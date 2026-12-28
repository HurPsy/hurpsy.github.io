---
title: "Importing runs"
app: hurpsyoutput
subject: output
weight: 40
---

You can bring your runs into the output app in two ways,
with the buttons on its [starting view](../output-app-starting-view/index.md) or from the [**Import** menu](../output-app-menus/index.md).

- If you choose to import runs, you select the run files yourself from one folder.
- If you choose to import a folder, the app finds all the run files in it and its subfolders,
  no matter how deep they are.

You can also drop run files and folders on the window of the output app,
for example to gather the runs of several lab computers.

If you import the run files yourself, you just find where your run files are, and select the ones you want.

![The file open dialog with six run files selected.](choose-run-files.png)

When the import is over, a message will report how it went.

![The output app after an import, with a message saying that six new runs were imported and none were updated, skipped or found with two versions.](import-report.png)

*If your message reports a failure, stay calm, and drink some soda pop.*

Your runs will then be listed in the [Runs tab](../runs-tab/index.md).

Every import adds to the runs you already have, even if they come from the sessions of different experiments.
The app lists your experiments on the left, with the number of runs you have for each,
and **All experiments** shows how many runs you have in total.

![The list of experiments, with three experiments and the number of runs for each. All experiments, at the top, shows the total.](experiments-list.png)

You select an experiment in this list to see only its runs.

## When a run arrives in two versions

A run may arrive again with recorded trials that differ from the ones in your library.
The app then keeps both versions.
When you select that run in the list, the app asks you which version should stay:

- **The one in the library** is the version you already had.
- **The one that came later** is the version that has just arrived.

*The run times are hidden here and in the other pictures, because these demonstration runs were made up.*
