function initializeGiftAnimation() {
  const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
  const source = document.querySelector("#gift-motion");
  const toggle = document.querySelector(".motion-toggle");
  let paused = preference.matches;

  const render = () => {
    source.media = paused ? "not all" : "all";
    const label = paused ? "Play animation" : "Pause animation";
    toggle.setAttribute("aria-label", label);
    toggle.setAttribute("data-paused", String(paused));
    toggle.title = label;
  };

  toggle.addEventListener("click", () => {
    paused = !paused;
    render();
  });
  preference.addEventListener("change", (event) => {
    if (event.matches) {
      paused = true;
      render();
    }
  });
  render();
  toggle.hidden = false;
}

// Prioritize the small still image and defer optional animation until page load.
// Without JavaScript the picture keeps its still-image fallback.
if (document.readyState === "complete") {
  initializeGiftAnimation();
} else {
  window.addEventListener("load", initializeGiftAnimation, { once: true });
}
