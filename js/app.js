// Shared app-shell behavior for every page.
// Loaded first, before tiles.js / events.js / give.js, since they
// call window.HubApp.reveal() after they render their own content.

(function () {
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  // Signals "JS is really running" so CSS can safely hide .reveal-init
  // elements before animating them in. If this line never runs (JS
  // blocked/broken), content simply stays visible — see style.css.
  document.documentElement.classList.add("js-ready");

  /**
   * Fades/slides elements in as they enter the viewport, staggered.
   * Elements should already have the "reveal-init" class in HTML/templates.
   * Safe to call with an empty list.
   */
  function reveal(elements, opts) {
    const els = Array.from(elements || []);
    if (!els.length) return;
    const stagger = (opts && opts.stagger) || 70;

    if (reduceMotion) {
      els.forEach((el) => el.classList.add("is-visible"));
      return;
    }

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const el = entry.target;
          const i = els.indexOf(el);
          const delay = Math.min(Math.max(i, 0), 8) * stagger;
          el.style.transitionDelay = `${delay}ms`;
          requestAnimationFrame(() => el.classList.add("is-visible"));
          // Clean up the inline delay once the transition has finished,
          // so it doesn't linger and slow down later hover/press states.
          setTimeout(() => { el.style.transitionDelay = ""; }, delay + 650);
          io.unobserve(el);
        });
      },
      { threshold: 0.15, rootMargin: "0px 0px -40px 0px" }
    );
    els.forEach((el) => io.observe(el));
  }

  // ---- App bar ----
  function initAppBar() {
    const bar = document.querySelector(".app-bar");
    if (!bar) return;

    const homeBtn = bar.querySelector("[data-scroll-top]");
    if (homeBtn) {
      homeBtn.addEventListener("click", (e) => {
        e.preventDefault();
        window.scrollTo({ top: 0, behavior: reduceMotion ? "auto" : "smooth" });
      });
    }

    if (bar.dataset.mode !== "scroll") return; // "static" bars are always visible via CSS

    const hero = document.querySelector(".hero");
    const threshold = hero ? hero.offsetHeight * 0.7 : 260;
    let ticking = false;

    function update() {
      bar.classList.toggle("is-visible", window.scrollY > threshold);
      ticking = false;
    }
    window.addEventListener(
      "scroll",
      () => {
        if (!ticking) {
          requestAnimationFrame(update);
          ticking = true;
        }
      },
      { passive: true }
    );
    update();
  }

  initAppBar();

  window.HubApp = { reduceMotion, reveal };
})();
