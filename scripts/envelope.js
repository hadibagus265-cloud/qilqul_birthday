export function initEnvelope(showScreen) {
  const button = document.getElementById("open-envelope");
  let opened = false;
  button.addEventListener("click", () => {
    if (opened) return;
    opened = true;
    button.classList.add("opening");
    setTimeout(() => showScreen("letter-screen"), 1050);
  });
}
