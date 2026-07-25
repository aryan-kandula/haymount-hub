document.querySelectorAll(".give-copy-btn").forEach((btn) => {
  btn.addEventListener("click", async () => {
    const text = btn.getAttribute("data-copy");
    const original = btn.textContent;
    try {
      await navigator.clipboard.writeText(text);
      btn.textContent = "Copied ✓";
    } catch (err) {
      btn.textContent = "Couldn't copy — select manually";
    }
    setTimeout(() => { btn.textContent = original; }, 2000);
  });
});

if (window.HubApp) {
  window.HubApp.reveal(document.querySelectorAll(".give-primary, .give-card"), { stagger: 70 });
}
