# Working rules for hurpsy.github.io

These rules apply to every Claude session in this repository. The repository holds the source of the HurPsy project site, https://hurpsy.github.io, built with Hugo.

## What the site is for

- **Audience:** international researchers, grant reviewers, and anyone who wants to see what HurPsy does. The pages are in English.
- **No code on the pages:** the site shows what the apps do and how to use them, never HurPsy's source code. A later series on HurPsyLib's main classes is planned, but only when the user asks for it.
- **Other tools:** HurPsy doesn't compete with other experiment software. When the other tools come up, use the user's framing: HurPsyDesign was born out of necessity, to help junior researchers who were unfamiliar with, or not yet efficient in, the widely used tools such as PsychoPy, OpenSesame, E-Prime, Presentation, Inquisit and jsPsych. Make no comparisons.
- **Sources:** never invent citations. Cite a paper only after checking that it exists and says what the page claims; otherwise phrase the claim so that it needs no source.

## The HurPsy code repository

The apps live in a separate repository, `C:\Users\freeb\source\repos\HurPsy`. Read it to check facts (property names, menu items, how a test experiment is built), but never change anything there from this repository. Its own `CLAUDE.md` describes the projects.

### HurPsy's memory

Before writing or revising a page about the apps, read the HurPsy environment's memory index, `C:\Users\freeb\.claude\projects\C--Users-freeb-source-repos-HurPsy\memory\MEMORY.md`, and the notes on the page's feature, even when the user doesn't ask for it.
The memory is a map of the user's past decisions, and some notes are out of date or record ideas that were dropped.
What a page says comes from the HurPsy repository itself: its code, its checklist and settings files, its `Plans` folder and its commit messages.
When the user's materials name a version, read the code at that version's tag.
Pages teach the general concepts, not the exact machinery behind every feature, so don't fact-check every detail against the latest code.
When a memory note and the code disagree in a way that would change a concept the page explains, tell the user before writing it into a page.
Never change HurPsy's memory from this repository.

## Pages

- **One page per item:** every distinct item, property or task gets a page of its own. A group page, such as Stimuli, only names the kinds and links to their pages. What something is and how it is made belong on different pages.
- **The user's materials come first:** the user puts .docx files with notes and screenshots in the `Source` folder, which Git ignores. Read them with `pandoc` and take the pictures out with `pandoc --extract-media`. Headings name the pages, and strikethrough text is directions for Claude, never page text. When the text conflicts with the app or with another page, report the conflict and don't create that page.
- **The user's corrections go into memory:** when the user corrects a page, save in this environment's memory what was learned about a feature: where the reading of the code was wrong, how the user wants the feature explained, and what a page should leave out for now. Date each note and name the version it applies to. Don't save facts the code already records, such as property names or menu items.
- **Pictures are the user's screenshots.** Every picture gets alt text that says what it shows.
- **Style:** calm, plain sentences about what "you" can do and how it helps, without "we". The picture comes right after the text it illustrates. Use the app's own labels in bold (**Stimulus Sets**, **Use count within block**).
- **Boxes:** hints and side explanations go in a blue info box with a short title, as in `> [!INFO] Where HurPsy stands`. Don't use other kinds unless the user asks.
- **File names:** a page is `content/short-name/index.md`, and its pictures go in the same folder, named after what they show (`stimulus-set.png`, not `image7.png`).
- **The index of all pages:** the `subject` and `weight` lines at the top of a page decide its place in the index. The subjects are listed in `content/all-pages/index.md`. Link a new page from the older pages that mention its item.

## Checking a change

- Build with `hugo build --panicOnWarning` before reporting a change. The publishing workflow builds in the same way, so a warning here would stop the site from publishing.
- For a look in the browser, the `hugo-preview` configuration in `.claude/launch.json` runs `hugo server` on http://127.0.0.1:1313.
- The workflow names the Hugo version it installs, with the checksum of the file. Change both when the user moves to a newer version.

## Branches, commits and publishing

- **Branch names:** `MM-dd-NN-short-kebab-description`: the month and day, then a two-digit running number for that day, then a short description, as in `11-22-01-tutorial-1-introduction`. For NN, take the highest number among the existing branches with today's prefix and add 1, or start at 01.
- **A branch per task:** every new task that changes files starts on a new branch, made off whatever branch is checked out. Corrections to the task in progress stay on its branch.
- **Commit messages:** they start with "ClaudeCode" and say in one sentence what was done, as in "ClaudeCode added the first tutorial page: ...".
- **Asking first:** commit only when the user asks, and never push or merge without being asked. A push to `master` publishes the site within a minute or two, through `.github/workflows/publish.yml`.
- **"send it over"** means, in this repository: commit any uncommitted work on its branch, fast-forward `master` to it, and push `master`. There are no version tags and no documentation rebuild here; those belong to the HurPsy repository. Stop and ask if the merge is not a fast-forward.
- **"bring it down"** means: fetch origin, fast-forward `master`, list any new branches without merging them, and report.

## Writing style

- Write plain sentences that non-coders can read, with a subject in every sentence. Avoid sentence fragments and brief labels on the pages: almost always write a complete sentence instead. Comments in configuration files are full sentences too: "This workflow builds the site...".
- **App names:** only the main pages, which are the home page and each app's own page, use the apps' real names, because the names may change. Every other page says "the design app" (HurPsyDesign), "the session app" (HurPsySession), "the run app" (HurPsyRun) or "the output app" (HurPsyOutput) in its text, title and alt text, in plain text without bold. The description of each app's own page ties its name to the general one, as in "This is the design app, which...". When the user's materials use a real name on another page, write the general one.
- On the main pages, bold a project name (HurPsyDesign, HurPsySession, HurPsyRun, HurPsyOutput, HurPsyLib) only the first time the text introduces it, and write it plain after that. Bold is otherwise kept for the app's own labels, such as **Stimulus Sets**, and for terms being defined. When the user's own text bolds a project name past its first mention, or leaves the first mention plain, point it out and correct it.
- Act only when the user's message has a clear action verb such as "add", "change", "write" or "send". Without one, discuss: observations, options, a recommendation, questions.
