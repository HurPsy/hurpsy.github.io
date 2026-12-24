# hurpsy.github.io

This repository holds the source of the HurPsy project site, https://hurpsy.github.io. The pages are Markdown files in `content`, and Hugo turns them into the site.

## Working on the site

1. Install Hugo once. The workflow file names the version that publishes the site.
2. Preview the site while editing: `hugo server`, then open http://localhost:1313.
3. Push to `master`. The workflow in `.github/workflows/publish.yml` builds the site and publishes it on GitHub Pages.

## Adding a page

Add a folder to `content` with an `index.md` file, and put the page's pictures in the same folder. The `subject` and `weight` lines at the top of the file decide the page's place in the index of all pages.
