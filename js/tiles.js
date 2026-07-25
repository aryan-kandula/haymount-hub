// Each tile links to the real page on haymountumc.com (opens in a new tab).
// To add/edit/reorder tiles for the church, just edit this array —
// no other file needs to change.
const TILES = [
  {
    title: "Give",
    desc: "See every way to give — online, by text, mail, and more.",
    url: "give.html",
    accent: "var(--brick)",
    icon: "gift",
    internal: true,
  },
  {
    title: "Events",
    desc: "See everything coming up, from Sunday services to special events.",
    url: "https://www.haymountumc.com/events",
    accent: "var(--sage)",
    icon: "calendar",
  },
  {
    title: "Sermons",
    desc: "Watch or listen to recent messages.",
    url: "https://www.haymountumc.com/media",
    accent: "var(--ink)",
    icon: "play",
  },
  {
    title: "Watch Live",
    desc: "Join Sunday worship live on YouTube.",
    url: "https://www.youtube.com/@HaymountUMC/streams",
    accent: "var(--brick)",
    icon: "live",
  },
  {
    title: "About Us",
    desc: "Our story, our beliefs, and our staff.",
    url: "https://www.haymountumc.com/about",
    accent: "var(--gold-deep)",
    icon: "info",
  },
  {
    title: "Get Connected",
    desc: "Find a small group, Sunday School class, or next step.",
    url: "https://www.haymountumc.com/connect",
    accent: "var(--sage)",
    icon: "handshake",
  },
  {
    title: "Children & Youth",
    desc: "Ministries for kids and students of every age.",
    url: "https://www.haymountumc.com/children-and-youth",
    accent: "var(--gold-deep)",
    icon: "child",
  },
  {
    title: "Adult Groups",
    desc: "Sunday School classes and adult small groups.",
    url: "https://www.haymountumc.com/adult-groups",
    accent: "var(--ink)",
    icon: "group",
  },
  {
    title: "Missions & Outreach",
    desc: "How we serve Fayetteville and beyond.",
    url: "https://www.haymountumc.com/missions-and-outreach",
    accent: "var(--brick)",
    icon: "globe",
  },
  {
    title: "Worship & Music",
    desc: "Choirs, praise band, and worship arts.",
    url: "https://www.haymountumc.com/worship-music",
    accent: "var(--gold-deep)",
    icon: "music",
  },
  {
    title: "Preschool",
    desc: "Haymount UMC Preschool information and enrollment.",
    url: "https://www.haymountumc.com/pages/preschool",
    accent: "var(--sage)",
    icon: "star",
  },
  {
    title: "News",
    desc: "Recent updates and stories from the church.",
    url: "https://www.haymountumc.com/news",
    accent: "var(--ink)",
    icon: "news",
  },
];

const ICONS = {
  gift: '<path d="M20 12v10H4V12M2 7h20v5H2zM12 22V7M12 7c-1.5-4-6-4-6-1.5S8.5 7 12 7Zm0 0c1.5-4 6-4 6-1.5S15.5 7 12 7Z"/>',
  calendar: '<rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/>',
  play: '<circle cx="12" cy="12" r="10"/><path d="M10 8l6 4-6 4V8Z"/>',
  live: '<circle cx="12" cy="12" r="3"/><path d="M4.9 4.9a10 10 0 0 0 0 14.1M19.1 4.9a10 10 0 0 1 0 14.1M8 8a5 5 0 0 0 0 8M16 8a5 5 0 0 1 0 8"/>',
  info: '<circle cx="12" cy="12" r="10"/><path d="M12 16v-5M12 8h.01"/>',
  handshake: '<path d="M8 12l3 3 6-6M4 10l4-4h4l3 3M20 10l-4-4h-4"/>',
  child: '<circle cx="12" cy="6" r="3"/><path d="M6 21v-6a6 6 0 0 1 12 0v6"/>',
  group: '<circle cx="8" cy="9" r="3"/><circle cx="16" cy="9" r="3"/><path d="M2 21v-2a5 5 0 0 1 5-5h2M15 21v-2a5 5 0 0 0-5-5M22 21v-2a5 5 0 0 0-5-5"/>',
  globe: '<circle cx="12" cy="12" r="10"/><path d="M2 12h20M12 2a15 15 0 0 1 0 20M12 2a15 15 0 0 0 0 20"/>',
  music: '<path d="M9 18V5l12-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="18" cy="16" r="3"/>',
  star: '<path d="M12 2l3 7 7 1-5.5 5 1.5 7-6-4-6 4 1.5-7L2 10l7-1 3-7Z"/>',
  news: '<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M7 8h10M7 12h10M7 16h6"/>',
};

function renderTiles() {
  const grid = document.getElementById("tile-grid");
  grid.innerHTML = TILES.map((t) => {
    const target = t.internal ? "" : `target="_blank" rel="noopener"`;
    const meta = t.internal
      ? `In this app <span aria-hidden="true">→</span>`
      : `Opens on haymountumc.com <span aria-hidden="true">↗</span>`;
    return `
    <a class="tile reveal-init" style="--tile-accent:${t.accent}" href="${t.url}" ${target}>
      <svg class="tile-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        ${ICONS[t.icon] || ICONS.info}
      </svg>
      <span class="tile-title">${t.title}</span>
      <p class="tile-desc">${t.desc}</p>
      <span class="tile-meta">${meta}</span>
    </a>
  `;
  }).join("");

  if (window.HubApp) {
    window.HubApp.reveal(grid.querySelectorAll(".tile"), { stagger: 55 });
  }
}

renderTiles();
