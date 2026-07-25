const CHURCH_TZ = "America/New_York";

function formatWhen(startIso, endIso) {
  const start = new Date(startIso);
  const dateStr = start.toLocaleDateString("en-US", {
    timeZone: CHURCH_TZ,
    weekday: "long",
    month: "long",
    day: "numeric",
  });
  const startTime = start.toLocaleTimeString("en-US", {
    timeZone: CHURCH_TZ,
    hour: "numeric",
    minute: "2-digit",
  });
  if (!endIso) return `${dateStr} · ${startTime}`;
  const end = new Date(endIso);
  const sameDay = start.toDateString() === end.toDateString();
  if (!sameDay) {
    const endDateStr = end.toLocaleDateString("en-US", {
      timeZone: CHURCH_TZ,
      month: "long",
      day: "numeric",
    });
    return `${dateStr} – ${endDateStr}`;
  }
  const endTime = end.toLocaleTimeString("en-US", {
    timeZone: CHURCH_TZ,
    hour: "numeric",
    minute: "2-digit",
  });
  return `${dateStr} · ${startTime} – ${endTime}`;
}

function dateBadge(startIso) {
  const d = new Date(startIso);
  const day = d.toLocaleDateString("en-US", { timeZone: CHURCH_TZ, day: "numeric" });
  const month = d.toLocaleDateString("en-US", { timeZone: CHURCH_TZ, month: "short" });
  return { day, month };
}

function eventCardHtml(ev) {
  const { day, month } = dateBadge(ev.start);
  const when = formatWhen(ev.start, ev.end);
  const locationLine = ev.location ? ` · ${ev.location}` : "";
  return `
    <a class="event-card reveal-init" href="${ev.url}" target="_blank" rel="noopener">
      <div class="event-date"><span class="day">${day}</span><span class="month">${month}</span></div>
      <div class="event-body">
        ${ev.recurring ? '<span class="event-badge">Weekly</span>' : ""}
        <h3 class="event-title">${ev.title}</h3>
        <p class="event-when">${when}${locationLine}</p>
        <p class="event-summary">${ev.description || "Tap for full details."}</p>
        <span class="event-link">View details ↗</span>
      </div>
    </a>
  `;
}

function skeletonHtml() {
  const card = `
    <div class="event-skeleton" aria-hidden="true">
      <div class="skeleton-block"></div>
      <div class="skeleton-lines">
        <div class="skeleton-block"></div>
        <div class="skeleton-block"></div>
        <div class="skeleton-block"></div>
      </div>
    </div>`;
  return card.repeat(3);
}

async function loadEvents() {
  const list = document.getElementById("events-list");
  list.innerHTML = skeletonHtml();

  try {
    const res = await fetch("data/events.json", { cache: "no-store" });
    if (!res.ok) throw new Error(`Status ${res.status}`);
    const data = await res.json();
    const events = (data.events || []).filter((e) => new Date(e.start) >= new Date());

    if (events.length === 0) {
      list.innerHTML = `<p class="events-status">Nothing on the calendar right now — check the full calendar for the latest.</p>`;
      return;
    }
    list.innerHTML = events.map(eventCardHtml).join("");
    if (window.HubApp) {
      window.HubApp.reveal(list.querySelectorAll(".event-card"), { stagger: 60 });
    }
  } catch (err) {
    console.error("Could not load events.json:", err);
    list.innerHTML = `<p class="events-status">Couldn't load events right now — see the full calendar below.</p>`;
  }
}

loadEvents();
