export function startAmbientHearts() {
  const layer = document.querySelector(".ambient-hearts");
  function addHeart() {
    const heart = document.createElement("span");
    heart.className = "ambient-heart";
    heart.textContent = Math.random() > .5 ? "♡" : "✧";
    heart.style.left = Math.random() * 100 + "%";
    heart.style.fontSize = (12 + Math.random() * 17) + "px";
    heart.style.animationDuration = (8 + Math.random() * 8) + "s";
    layer.appendChild(heart);
    setTimeout(() => heart.remove(), 17000);
  }
  setInterval(addHeart, 950);
}
