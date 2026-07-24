/**
 * fetch-events.js
 * Downloads the church's public Tithely ICS calendar feed and converts it
 * into a small, clean data/events.json file that the Hub site reads.
 *
 * Run automatically once a day by .github/workflows/update-events.yml
 * Can also be run locally:  node scripts/fetch-events.js [path-to-ics-file]
 */

const fs = require("fs");
const path = require("path");

const ICS_URL = "https://www.haymountumc.com/events.ics";
const OUTPUT_PATH = path.join(__dirname, "..", "data", "events.json");
const MAX_EVENTS = 8; // how many cards to show on the Hub

// ---- 1. Load ICS text (from the web in CI, or from a local file for testing) ----
async function loadIcsText() {
  const localOverride = process.argv[2];
  if (localOverride) {
    return fs.readFileSync(localOverride, "utf8");
  }
  const res = await fetch(ICS_URL);
  if (!res.ok) {
    throw new Error(`Failed to fetch ICS feed: ${res.status} ${res.statusText}`);
  }
  return res.text();
}

// ---- 2. Unfold ICS lines (lines starting with a space continue the previous line) ----
function unfold(icsText) {
  const rawLines = icsText.split(/\r\n|\n|\r/);
  const lines = [];
  for (const line of rawLines) {
    if (line.startsWith(" ") && lines.length > 0) {
      lines[lines.length - 1] += line.slice(1);
    } else {
      lines.push(line);
    }
  }
  return lines;
}

// ---- 3. Parse VEVENT blocks into simple objects ----
function unescapeText(str = "") {
  return str
    .replace(/\\n/gi, " ")
    .replace(/\\,/g, ",")
    .replace(/\\;/g, ";")
    .replace(/\\\\/g, "\\")
    .trim();
}

function parseDate(value) {
  // Handles both floating (YYYYMMDDTHHMMSS) and UTC (...Z) forms
  const m = value.match(/^(\d{4})(\d{2})(\d{2})T(\d{2})(\d{2})(\d{2})(Z)?$/);
  if (!m) return null;
  const [, y, mo, d, h, mi, s, z] = m;
  const iso = `${y}-${mo}-${d}T${h}:${mi}:${s}${z ? "Z" : ""}`;
  return new Date(iso);
}

function parseEvents(lines) {
  const events = [];
  let current = null;

  for (const line of lines) {
    if (line === "BEGIN:VEVENT") {
      current = {};
      continue;
    }
    if (line === "END:VEVENT") {
      if (current) events.push(current);
      current = null;
      continue;
    }
    if (!current) continue;

    const idx = line.indexOf(":");
    if (idx === -1) continue;
    let key = line.slice(0, idx);
    const value = line.slice(idx + 1);
    key = key.split(";")[0]; // strip params like ;VALUE=URI

    switch (key) {
      case "UID":
        current.uid = value;
        break;
      case "SUMMARY":
        current.title = unescapeText(value);
        break;
      case "DESCRIPTION":
        current.description = unescapeText(value);
        break;
      case "LOCATION":
        current.location = unescapeText(value);
        break;
      case "URL":
        current.url = value.trim();
        break;
      case "DTSTART":
        current.start = parseDate(value.trim());
        break;
      case "DTEND":
        current.end = parseDate(value.trim());
        break;
      case "ATTACH":
        current.image = value.trim();
        break;
      default:
        break;
    }
  }
  return events.filter((e) => e.title && e.start);
}

// ---- 4. Curate: drop past events, collapse weekly recurring services ----
function curate(events) {
  const now = new Date();
  const future = events
    .filter((e) => e.start >= now)
    .sort((a, b) => a.start - b.start);

  const countByTitle = {};
  for (const e of future) {
    countByTitle[e.title] = (countByTitle[e.title] || 0) + 1;
  }

  const seenRecurring = new Set();
  const curated = [];

  for (const e of future) {
    const isRecurring = countByTitle[e.title] >= 4; // 4+ future instances = standing weekly service
    if (isRecurring) {
      if (seenRecurring.has(e.title)) continue; // keep only the next occurrence
      seenRecurring.add(e.title);
    }
    curated.push({
      id: e.uid,
      title: e.title,
      start: e.start.toISOString(),
      end: e.end ? e.end.toISOString() : null,
      location: e.location || "",
      description: (e.description || "").slice(0, 220),
      url: e.url || "https://www.haymountumc.com/events",
      image: e.image || null,
      recurring: isRecurring,
    });
    if (curated.length >= MAX_EVENTS) break;
  }
  return curated;
}

// ---- 5. Run ----
(async () => {
  try {
    const icsText = await loadIcsText();
    const lines = unfold(icsText);
    const events = parseEvents(lines);
    const curated = curate(events);

    const output = {
      generatedAt: new Date().toISOString(),
      source: ICS_URL,
      events: curated,
    };

    fs.mkdirSync(path.dirname(OUTPUT_PATH), { recursive: true });
    fs.writeFileSync(OUTPUT_PATH, JSON.stringify(output, null, 2));
    console.log(`Wrote ${curated.length} events to ${OUTPUT_PATH}`);
  } catch (err) {
    console.error("Error updating events.json:", err);
    process.exit(1);
  }
})();
