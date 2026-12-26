
import { playMusic } from "./music.js";

// Ganti PIN sesuai keinginanmu.
const SECRET_PIN = "271209";

export function initPin(showScreen) {
  let entered = "";

  const dots = [...document.querySelectorAll("#pin-dots span")];
  const message = document.getElementById("pin-message");
  const card = document.querySelector(".pin-card");
  const keypad = document.getElementById("keypad");

  function render() {
    dots.forEach((dot, index) => {
      dot.classList.toggle("filled", index < entered.length);
    });

    document.getElementById("pin-dots").setAttribute(
      "aria-label",
      `PIN terisi ${entered.length} dari 6`
    );
  }

  function submit() {
    if (entered.length !== 6) return;

    if (entered === SECRET_PIN) {
      message.textContent = "Correct! Your surprise is ready ♡";
      message.style.color = "#8b9d78";

      // Musik mulai diputar ketika PIN benar.
      playMusic();

      setTimeout(() => {
        showScreen("envelope-screen");
      }, 650);

    } else {
      message.textContent = "Oops, PIN-nya belum tepat. Coba lagi ya ♡";

      card.classList.remove("shake");
      void card.offsetWidth;
      card.classList.add("shake");

      entered = "";
      render();
    }
  }

  keypad.addEventListener("click", event => {
    const key = event.target.closest("button")?.dataset.key;

    if (!key) return;

    if (key === "clear") {
      entered = entered.slice(0, -1);
    } else if (key === "enter") {
      submit();
    } else if (entered.length < 6) {
      entered += key;
    }

    render();

    if (entered.length === 6) {
      message.textContent = "Tekan tombol hati untuk membuka ♡";
    }
  });

  window.addEventListener("reset-pin", () => {
  entered = "";
  message.textContent = "";
  card.classList.remove("shake");
  render();
});
}

