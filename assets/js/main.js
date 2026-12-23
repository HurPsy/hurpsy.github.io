// This button stops and restarts the sliding row of icons.
document.querySelector(".pause")?.addEventListener("click", event => {
  event.target.textContent = document.body.classList.toggle("paused") ? "Move" : "Pause";
});

// These arrows move the slideshow of app cards, and each one fades when there is no card left on its side.
const cards = document.querySelector(".cards");
if (cards) {
  const buttons = document.querySelectorAll(".arrows button");
  const update = () => {
    buttons[0].disabled = cards.scrollLeft < 5;
    buttons[1].disabled = cards.scrollLeft > cards.scrollWidth - cards.clientWidth - 5;
  };
  buttons.forEach(button => button.addEventListener("click", () => {
    const [first, second] = cards.children;
    cards.scrollBy({ left: button.dataset.step * (second.offsetLeft - first.offsetLeft), behavior: "smooth" });
  }));
  cards.addEventListener("scroll", update);
  addEventListener("resize", update);
  update();
}
