export function initBouquet() {
  const stage = document.getElementById("bouquet-stage");
  const button = document.getElementById("bloom-button");
  const caption = document.getElementById("bloom-caption");
  const petals = document.getElementById("petals");
  button.addEventListener("click", () => {
    stage.classList.add("bloomed");
    caption.textContent = "A little beauty, just like your smile. ♡";
    button.textContent = "Bloomed with love ✓";
    button.disabled = true;
    for (let i = 0; i < 18; i++) {
      const petal = document.createElement("span");
      petal.textContent = "✿";
      petal.style.cssText = `position:absolute;left:${10 + Math.random()*80}%;top:${15 + Math.random()*55}%;color:#d98eaa;font-size:${12+Math.random()*14}px;opacity:0;animation:petalPop 1.8s ease-out ${Math.random()*.8}s forwards`;
      petals.appendChild(petal);
    }
  });
  const style = document.createElement("style");
  style.textContent = "@keyframes petalPop{0%{opacity:0;transform:translateY(25px) rotate(0)}25%{opacity:.9}100%{opacity:0;transform:translateY(-65px) rotate(180deg)}}";
  document.head.appendChild(style);
}
