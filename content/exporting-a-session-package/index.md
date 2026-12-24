---
title: "Exporting a session package"
app: hurpsydesign
subject: sessions
weight: 80
---

When you have completed building your experiment pattern in **HurPsyDesign**,
verified that no [validation problems](../validation/index.md) remain,
and your [previews](../session-preview/index.md) satisfy you
about the distribution of set picks and the placement of stimuli,
you can export a package of sessions to run with actual participants.

You click on the **Export Session Package...** option of the [Session menu](../session-menu/index.md),
and you see this mini dialog for you to choose the number of sessions to put in the package,
and to limit the number of runs, if you want to impose any limit.

![The Export Session Package dialog, with a box for the number of sessions and three choices for how many times each session may be run.](export-session-package.png)

Then you can save your package in a folder you choose.

![The save window with the name of the new session package in the File name box.](save-session-package.png)

If your experiment's sessions are going to be run on computers other than the one you have designed on,
you will need to make this package available on those computers,
which should have the **HurPsySession** and **HurPsyRun** apps installed.

## Your package is sealed

HurPsyDesign seals your package with a label,
which lists every session file and stimulus file inside, with a kind of fingerprint for each one.
When you [open the package](../opening-a-session-package/index.md),
HurPsySession checks the files against that label.
If a file is missing, changed or added,
HurPsySession refuses to open the package and tells you what is wrong.
