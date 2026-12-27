---
title: "Exporting a session package"
app: hurpsydesign
subject: sessions
weight: 80
---

When you have completed building your experiment pattern in the design app,
verified that no [validation problems](../validation/index.md) remain,
and your [previews](../session-preview/index.md) satisfy you
about the distribution of set picks and the placement of stimuli,
you can export a package of sessions to run with actual participants.

You click on the **Export Session Package...** option of the [Session menu](../session-menu/index.md),
and you see this mini dialog for you to choose the number of sessions to put in the package,
and to limit how many times each session is run for data on a computer, if you want to.

![The Export Session Package dialog, with a box for the number of sessions and three choices for how many times each session may be run. Once is selected.](export-session-package.png)

If a session [has used up its runs](../run-counts/index.md),
someone supervising the sessions can still [override the limit](../overriding-the-run-limit/index.md) by giving a reason.

You may expect the limit to cover all computers together,
but each computer counts its own runs.
Here is [what you should know about run limits](../what-you-should-know/index.md#run-limits-and-run-history).

Then you can save your package in a folder you choose.

![The save window with the name of the new session package in the File name box.](save-session-package.png)

If your experiment's sessions are going to be run on computers other than the one you have designed on,
you will need to make this package available on those computers,
which should have the session app and the run app installed.

## Your package is sealed

The design app seals your package with a label,
which lists every session file and stimulus file inside, with a kind of fingerprint for each one.
When you [open the package](../opening-a-session-package/index.md),
the session app checks the files against that label.
If a file is missing, changed or added,
the session app refuses to open the package and tells you what is wrong.

You may expect the label to protect your files,
but someone can change them and make a new label.
Here is [what you should know about package checks](../what-you-should-know/index.md#package-checks).
