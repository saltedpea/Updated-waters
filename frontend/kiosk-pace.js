/* Shared by the story and films. Scrolling changes speed, never the destination. */
window.createKioskPace = function (button) {
  const prompt = document.getElementById("still-there");
  let automatic, boost;

  function setAuto(on) {
    automatic = on;
    boost = 0;
    button.textContent = on ? "Auto on" : "Auto off";
    button.setAttribute("aria-pressed", String(on));
    button.title = on ? "Scroll to speed up · Next to jump · Click for manual navigation"
      : "Click to advance automatically";
  }

  button.addEventListener("click", () => setAuto(!automatic));
  return {
    reset() {
      setAuto(!window.matchMedia("(prefers-reduced-motion: reduce)").matches);
    },
    get auto() { return automatic; },
    get blocked() { return document.hidden || !prompt.hidden; },
    clearBoost() { boost = 0; },
    accelerate(pixels) {
      // A wheel notch gives a short burst. Continuous trackpad input is capped at 5×.
      boost = Math.min(4, boost + pixels / 40);
    },
    elapsed(dt) {
      const elapsed = dt * (1 + boost);
      boost = Math.max(0, boost - 2 * dt);
      return elapsed;
    },
  };
};
