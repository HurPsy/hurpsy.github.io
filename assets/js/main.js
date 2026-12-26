// This button stops and restarts the sliding row of icons.
document.querySelector(".pause")?.addEventListener("click", event => {
  event.target.textContent = document.body.classList.toggle("paused") ? "Move" : "Pause";
});

// These arrows move the slideshow of app cards, by a click or when a mouse pointer rests on them for a moment.
// Each one disappears when there is no card left on its side.
const cards = document.querySelector(".cards");
if (cards) {
  const buttons = [...document.querySelectorAll(".arrow")];
  const move = (button) => {
    const [first, second] = cards.children;
    cards.scrollBy({ left: button.dataset.step * (second.offsetLeft - first.offsetLeft) });
  };
  for (const button of buttons) {
    let timer, visited = false, movedAt = -Infinity;
    const leave = () => { visited = false; clearTimeout(timer); };
    button.addEventListener("pointermove", (event) => {
      // The page can also slide under a pointer that stands still, and that doesn't count.
      if (visited || event.pointerType !== "mouse" || (!event.movementX && !event.movementY)) return;
      // The pointer moves one card only, until it leaves the arrow and comes back.
      visited = true;
      timer = setTimeout(() => { movedAt = performance.now(); move(button); }, 120);
    });
    button.addEventListener("pointerleave", leave);
    button.addEventListener("click", () => {
      clearTimeout(timer);
      // Someone who came to click may find that the pointer has just moved the card, so that click doesn't move another.
      if (performance.now() - movedAt > 700) move(button);
    });
    // A button that disappears under the pointer doesn't notice when the pointer leaves.
    button.addEventListener("rest", leave);
  }
  const update = () => {
    buttons[0].disabled = cards.scrollLeft < 5;
    buttons[1].disabled = cards.scrollLeft > cards.scrollWidth - cards.clientWidth - 5;
    for (const button of buttons) if (button.disabled) button.dispatchEvent(new Event("rest"));
  };
  cards.addEventListener("scroll", update);
  addEventListener("resize", update);
  update();
}

// One turn of the mouse wheel or one key press calls the given "jump" function with 1 (down) or -1 (up).
// The function returns true if it started a jump. If it returns false, the page scrolls as usual.
const jumpWith = (jump) => {
  let moving = false, locked = false, lastWheel = 0;
  const start = (step) => {
    if (!jump(step)) return false;
    moving = true;
    setTimeout(() => { moving = false; }, 700);
    return true;
  };

  addEventListener("wheel", (event) => {
    if (event.ctrlKey || event.shiftKey || Math.abs(event.deltaX) >= Math.abs(event.deltaY)) return;
    // A touchpad keeps sending wheel events after the fingers stop, and they all belong to the same jump.
    const quiet = event.timeStamp - lastWheel > 150;
    lastWheel = event.timeStamp;
    if (locked && (moving || !quiet)) return event.preventDefault();
    locked = start(Math.sign(event.deltaY));
    if (locked) event.preventDefault();
  }, { passive: false });

  addEventListener("keydown", (event) => {
    if (event.ctrlKey || event.altKey || event.metaKey) return;
    if (event.key === " " && event.target.closest("a, button")) return;
    const step = { ArrowDown: 1, PageDown: 1, " ": event.shiftKey ? -1 : 1, ArrowUp: -1, PageUp: -1 }[event.key];
    if (step && (moving || start(step))) event.preventDefault();
  });
};

// The home page jumps from one full screen to the next. Touch screens get the same from the style sheet.
// A section much taller than the window scrolls as usual until its end.
const screens = [...document.querySelectorAll(".screen")];
if (screens.length) {
  jumpWith((step) => {
    const here = scrollY;
    const end = document.documentElement.scrollHeight - innerHeight;
    const tops = screens.map((screen) => Math.min(screen.getBoundingClientRect().top + here, end));
    const current = tops.findLastIndex((top) => top <= here + 5);
    const bottom = screens[current].getBoundingClientRect().bottom;
    if (!screens[current + step]) return false;
    // A section that is only a little taller than the window doesn't hold the jump back.
    const spare = 0.15 * innerHeight;
    if (step > 0 ? bottom > innerHeight + spare : here > tops[current] + spare) return false;
    scrollTo({ top: tops[current + step] });
    return true;
  });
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
// From the splash, the page jumps to the first panel, and every further jump opens the next panel and closes the last one.
const points = document.querySelector(".points");
if (points) {
  const folds = makeFolds(points);
  folds.open(folds.buttons[0]);

  const sheet = document.querySelector(".sheet");
  const panels = [...points.children];

  // This function tells where the page must stand when the given panel is the open one.
  // It counts with the heights that the panels will have after their lists have finished sliding.
  const placeOf = (chosen) => {
    const sheetTop = sheet.getBoundingClientRect().top + scrollY;
    const { paddingTop, paddingBottom } = getComputedStyle(sheet);
    const space = parseFloat(paddingTop);
    // This is the room that the style sheet keeps free above a panel, so that the "All pages" button doesn't cover it.
    const room = parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop) || 16;
    const gap = parseFloat(getComputedStyle(points).rowGap);
    const heights = panels.map((panel, i) => {
      const fold = panel.querySelector(".fold");
      return panel.offsetHeight - fold.offsetHeight + (i === chosen ? fold.firstElementChild.scrollHeight : 0);
    });
    const sum = (list) => list.reduce((total, height) => total + height + gap, 0);
    if (sum(heights) - gap + space + parseFloat(paddingBottom) <= innerHeight + 1) return sheetTop;
    return sheetTop + space + sum(heights.slice(0, chosen)) - room;
  };

  jumpWith((step) => {
    const onSplash = scrollY < (sheet.getBoundingClientRect().top + scrollY) / 2;
    const current = folds.buttons.findIndex((button) => button.getAttribute("aria-expanded") === "true");
    if (onSplash && step < 0) return false;
    // A list that reaches out of the window scrolls as usual until its end.
    if (!onSplash && current >= 0) {
      const { top, bottom } = panels[current].getBoundingClientRect();
      if (step > 0 ? bottom > innerHeight + 5 : top < -5) return false;
    }
    const next = onSplash || current < 0 ? (step > 0 ? 0 : -1) : current + step;
    if (next >= panels.length) return false;
    if (next < 0) {
      scrollTo({ top: 0 });
      return true;
    }
    const place = placeOf(next);
    folds.open(folds.buttons[next]);
    scrollTo({ top: place });
    // While the lists slide, the page can be too short to reach its place, so it goes there once more after them.
    setTimeout(() => { if (Math.abs(scrollY - place) > 2) scrollTo({ top: place }); }, 600);
    return true;
  });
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
