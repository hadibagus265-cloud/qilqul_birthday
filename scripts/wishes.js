export function initWishes(showScreen) {
  const layer = document.getElementById("confetti-layer");
  function celebrate() {
    const symbols = ["✦", "♡", "✿", "●"];
    for (let i = 0; i < 65; i++) {
      const piece = document.createElement("span");
      piece.className = "confetti-piece";
      piece.textContent = symbols[Math.floor(Math.random() * symbols.length)];
      piece.style.left = Math.random() * 100 + "%";
      piece.style.animationDelay = Math.random() * 1.2 + "s";
      piece.style.color = ["#d78fa9", "#f2c879", "#b9c9a9", "#bd91b5"][i % 4];
      piece.style.fontSize = (10 + Math.random() * 13) + "px";
      layer.appendChild(piece);
      setTimeout(() => piece.remove(), 5000);
    }
  }
  document.getElementById("confetti-button").addEventListener("click", celebrate);
 
const startAgainBtn = document.getElementById("replay-button");

startAgainBtn?.addEventListener("click", () => {
  // Hentikan dan reset musik
  const audio = document.getElementById("birthday-audio");
  if (audio) {
    audio.pause();
    audio.currentTime = 0;
  }

  // Reset tombol musik
  const musicButton = document.getElementById("music-button");
  if (musicButton) {
    musicButton.textContent = "♫ Play music";
  }

  // Reset bouquet
  document.getElementById("bouquet-stage")?.classList.remove("bloomed");

  const bloomButton = document.getElementById("bloom-button");
  if (bloomButton) {
    bloomButton.disabled = false;
    bloomButton.textContent = "Make it bloom ✿";
  }

  const caption = document.getElementById("bloom-caption");
  if (caption) {
    caption.textContent = "A bouquet is waiting to bloom...";
  }

  const petals = document.getElementById("petals");
  if (petals) petals.innerHTML = "";

  // Reset PIN
  window.dispatchEvent(new Event("reset-pin"));

  // Kembali ke halaman PIN
  showScreen("pin-screen");
});
}