---
title: "Checking your experiment"
app: hurpsydesign
subject: basics
weight: 70
---

While your experiment is still incomplete, the design app can tell you what is missing.
You click **Check for Problems** in the [experiment details](../experiment-details/index.md),
and you see what the app finds in the **Validation** panel.

## You see what you must fix

A red panel means that there is a problem you must fix before you can [export your sessions](../exporting-a-session-package/index.md).
The experiment in this picture has items, but it has no blocks to use them in.

![The red Validation panel, with an error saying that the experiment has no blocks, a warning that lists the unused items, and the tooltip of the button that closes the panel.](validation-errors.png)

You can close the panel using the X button with the tooltip,
so it won't bother you while you are fixing the issues.
When you want to see it again, you click **Check for Problems** once more.

## You see what you may want to change

A yellow panel means that there are only warnings.
The experiment in this picture has a block, and nothing in it has to be fixed.
Warnings don't stop you from exporting your sessions,
but they can show you something you have forgotten.

![The yellow Validation panel, with warnings about a duration definition that is not used, a missing end-of-session trial and three unused items, and the tooltip of the Delete unused items button.](validation-warnings.png)

You can click **Check Again** after you make a change.
If you don't need the unused items, you can remove them with **Delete unused items**.
The app lists them first, so you can untick the ones you want to keep.

If a warning says that there is no end-of-session trial, as in this picture,
you can add a [special ending trial](../special-ending-trials/index.md).

You may expect the panel to show you every issue,
but it leaves out some items.
Here is [what you should know about validation warnings](../what-you-should-know/index.md#validation-warnings).
