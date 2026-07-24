// A short rotation of verses for the hero. Public-domain (KJV) text.
// Picks one deterministically per day, so it's stable all day and
// changes tomorrow — no fetch required.
const VERSES = [
  { text: "For I know the plans I have for you, plans to prosper you and not to harm you, plans to give you hope and a future.", ref: "Jeremiah 29:11" },
  { text: "Seek the welfare of the city where I have sent you, and pray to the Lord on its behalf, for in its welfare you will find your welfare.", ref: "Jeremiah 29:7" },
  { text: "Let us not grow weary of doing good, for in due season we will reap, if we do not give up.", ref: "Galatians 6:9" },
  { text: "And let us consider how to stir up one another to love and good works, not neglecting to meet together.", ref: "Hebrews 10:24-25" },
  { text: "Trust in the Lord with all your heart, and do not lean on your own understanding.", ref: "Proverbs 3:5" },
  { text: "Come to me, all who labor and are heavy laden, and I will give you rest.", ref: "Matthew 11:28" },
  { text: "Be strong and courageous. Do not be afraid; do not be discouraged, for the Lord your God will be with you wherever you go.", ref: "Joshua 1:9" },
];

function renderVerse() {
  const dayIndex = Math.floor(Date.now() / 86400000) % VERSES.length;
  const v = VERSES[dayIndex];
  const el = document.getElementById("verse");
  el.querySelector(".verse-text").textContent = `“${v.text}”`;
  el.querySelector(".verse-ref").textContent = v.ref;
}

renderVerse();
