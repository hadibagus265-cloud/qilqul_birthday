export function initGallery() {
  document.querySelectorAll(".polaroid").forEach(card => {
    card.addEventListener("click", () => {
      card.classList.toggle("selected");
    });
  });
}
