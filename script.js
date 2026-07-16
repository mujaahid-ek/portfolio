const hoverSound = new Audio("assets/hover.mp3");
const selectSound = new Audio("assets/select.mp3");

function playSound(sound) {
  const instance = sound.cloneNode();
  instance.play().catch(() => {});
}

document.querySelectorAll(".project-card, .link:not(.link--muted), .tool-link").forEach((el) => {
  el.addEventListener("mouseenter", () => playSound(hoverSound));
});

document.querySelectorAll("a[href]").forEach((el) => {
  el.addEventListener("click", () => playSound(selectSound));
});
