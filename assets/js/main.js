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

// The square buttons on the apps' pages and on the "All pages" page slide lists open and closed.
// A click opens one list and closes the others.
const makeFolds = (root) => {
  const buttons = [...root.querySelectorAll("button[aria-controls]")];
  const isOpen = (button) => button.getAttribute("aria-expanded") === "true";
  const open = (...chosen) => buttons.forEach((button) => {
    button.setAttribute("aria-expanded", chosen.includes(button));
    document.getElementById(button.getAttribute("aria-controls")).classList.toggle("closed", !chosen.includes(button));
  });
  buttons.forEach((button) => button.addEventListener("click", () => {
    const wasOpen = isOpen(button);
    open(...(wasOpen ? [] : [button]));
    // A list that closes above can pull the clicked heading out of sight, so the page brings it back.
    if (!wasOpen) setTimeout(() => button.scrollIntoView({ block: "nearest" }), 450);
  }));
  root.classList.add("folding");
  return { buttons, open };
};

// The first list on an app's page is open at the start.
const points = document.querySelector(".points");
if (points) {
  const folds = makeFolds(points);
  folds.open(folds.buttons[0]);
}

// Every card on the "All pages" page is closed at the start, and the search box opens the cards with matches.
// Every typed word must appear in the title of a page or in the heading of its subject.
const searchBox = document.querySelector(".search");
if (searchBox) {
  const input = searchBox.querySelector("input");
  const status = searchBox.querySelector("[role=status]");
  const index = document.querySelector(".index");
  const folds = makeFolds(index);
  const sections = [...index.querySelectorAll(".subject")];
  for (const section of sections) section.dataset.count = section.querySelector("small").textContent;

  const search = () => {
    const words = input.value.toLowerCase().split(/\s+/).filter(Boolean);
    const matches = (text) => words.every((word) => text.toLowerCase().includes(word));
    let count = 0;
    const found = [];
    for (const section of sections) {
      const { title, count: total } = section.dataset;
      let shown = 0;
      for (const item of section.querySelectorAll("li")) {
        item.hidden = !matches(`${title} ${item.textContent}`);
        if (!item.hidden) shown++;
      }
      if (matches(title) && section.querySelector("h2 a")) shown++;
      section.hidden = shown === 0;
      section.querySelector("small").textContent = words.length ? `${shown} of ${total}` : total;
      if (shown) found.push(section.querySelector("button"));
      count += shown;
    }
    folds.open(...(words.length ? found : []));
    if (words.length === 0) status.textContent = "";
    else if (count === 0) status.textContent = "No page has these words in its title or subject.";
    else status.textContent = count === 1 ? "One page matches." : `${count} pages match.`;
  };

  input.addEventListener("input", search);
  searchBox.hidden = false;
  search();
}
