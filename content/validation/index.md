---
title: "Checking your experiment"
app: hurpsydesign
subject: basics
weight: 70
---

While your experiment is still incomplete, the design app can tell you what is missing.
You see what it finds in the **Validation** panel.

## You see what you must fix

A red panel means that there is a problem you must fix before you can [export your sessions](../exporting-a-session-package/index.md).
The experiment in this picture has items, but it has no blocks to use them in.

![The red Validation panel, with a problem saying that the experiment has no blocks, and a warning that lists the unused items.](validation-errors.png)

## You see what you may want to change

After a block is added to the same experiment, only warnings are left, and the panel turns yellow.
Warnings don't stop you from exporting your sessions,
but they can show you something you have forgotten.

![The yellow Validation panel, with one warning that lists the unused items and another saying that the block has no trial patterns.](validation-warnings.png)

You can click **Check Again** after you make a change.
If you don't need the unused items, you can remove them with **Delete unused items**.

If a warning says that your session has no end-of-session trial,
you can add a [special ending trial](../special-ending-trials/index.md).

You may expect the panel to show you every issue,
but it leaves out some items.
Here is [what you should know about validation warnings](../what-you-should-know/index.md#validation-warnings).
