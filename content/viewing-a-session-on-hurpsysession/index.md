---
title: "Viewing a session on the session app"
app: hurpsysession
subject: sessions
weight: 100
---

After you [open a session package](../opening-a-session-package/index.md),
you will see the 'package view' of the session app,
which will be quite similar to the [session view dialog](../building-a-session/index.md) of the design app.

![The session app window with a package open. The left panel lists six sessions, the middle shows the Overview tab of the selected session, and the right panel shows the checks of the package and of this computer, with a warning that the keyboard layout differs.](session-view.png)

The main difference is that the package view of the session app does not have
the [Trials](../session-trials/index.md) tab listing the session trials in the order they will appear.
There is no reason it should provide such a list, now that sessions will be run in their actual order.

There are also some extra panels:

- The left panel lists the sessions stored in the package,
  with [the number of times each one has been run](../run-counts/index.md).
- The right panel has the results of the [package check](../exporting-a-session-package/index.md)
  and a few items about the current computer,
  like its [screen specs](../screen-calibration/index.md) and the [keyboard layout (mis)match](../choosing-keys-for-a-run/index.md) between the designer and session computers.

The warning in this picture is what you see
when you open the package on a computer with a different keyboard layout.
You can still run the session, but you should [check the keys](../choosing-keys-for-a-run/index.md) first.

The **Preview...** button shows every step of the selected session on the screen where it will run,
one click after another.
The sizes are true if you have [calibrated that screen](../screen-calibration/index.md).

When you are ready, you can [run the session](../running-a-session/index.md) you have selected.
