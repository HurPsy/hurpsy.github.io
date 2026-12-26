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

// The search box on the "All pages" page narrows the list while the visitor types.
// Every typed word must appear in the title of a page or in the heading of its subject.
const searchBox = document.querySelector(".search");
if (searchBox) {
  const input = searchBox.querySelector("input");
  const status = searchBox.querySelector("[role=status]");
  const sections = [...document.querySelectorAll(".index section")];

  const search = () => {
    const words = input.value.toLowerCase().split(/\s+/).filter(Boolean);
    const matches = (text) => words.every((word) => text.toLowerCase().includes(word));
    let count = 0;
    for (const section of sections) {
      const heading = section.querySelector("h2");
      let shown = 0;
      for (const item of section.querySelectorAll("li")) {
        item.hidden = !matches(`${heading.textContent} ${item.textContent}`);
        if (!item.hidden) shown++;
      }
      const headingMatches = matches(heading.textContent);
      if (headingMatches && heading.querySelector("a")) shown++;
      section.hidden = shown === 0;
      count += shown;
    }
    if (words.length === 0) status.textContent = "";
    else if (count === 0) status.textContent = "No page has these words in its title or subject.";
    else status.textContent = count === 1 ? "One page matches." : `${count} pages match.`;
  };

  input.addEventListener("input", search);
  searchBox.hidden = false;
  search();
}

// The square buttons on an app's page slide the lists open and closed, and only one list is open at a time.
const points = document.querySelector(".points");
if (points) {
  const buttons = [...points.querySelectorAll("button")];
  const open = (chosen) => buttons.forEach((button) => {
    button.setAttribute("aria-expanded", button === chosen);
    document.getElementById(button.getAttribute("aria-controls")).classList.toggle("closed", button !== chosen);
  });
  buttons.forEach((button) => button.addEventListener("click", () => {
    const wasOpen = button.getAttribute("aria-expanded") === "true";
    open(wasOpen ? null : button);
    // A list that closes above can pull the clicked heading out of sight, so the page brings it back.
    if (!wasOpen) setTimeout(() => button.scrollIntoView({ block: "nearest" }), 450);
  }));
  points.classList.add("folding");
  open(buttons[0]);
}
