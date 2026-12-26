import { initPin } from "./pin.js";
import { initEnvelope } from "./envelope.js";
import { initBouquet } from "./bouquet.js";
import { initMusic } from "./music.js";
import { initGallery } from "./gallery.js";
import { initWishes } from "./wishes.js";
import { startAmbientHearts } from "./effects.js";

export function showScreen(id) {
  document.querySelectorAll(".screen").forEach(screen => screen.classList.remove("active"));
  const target = document.getElementById(id);
  if (target) {
    target.classList.add("active");
    window.scrollTo({ top: 0, behavior: "smooth" });
  }
}

document.querySelectorAll("[data-next]").forEach(button => {
  button.addEventListener("click", () => showScreen(button.dataset.next));
});

initPin(showScreen);
initEnvelope(showScreen);
initBouquet();
initMusic();
initGallery();
initWishes(showScreen);
startAmbientHearts();
