---
title: "Overriding the run limit"
app: hurpsysession
subject: sessions
weight: 136
---

You may have to discard even a completed run for some reason.
In that case, the person supervising the sessions can override the run limit and start another run of the same session.

When a session has [no runs left](../run-counts/index.md), the big blue button on the session app says so.

![The button for starting a run of S01, with the word OVERRIDE on it and a line above it saying that S01 has no runs left. The Test Run and Robot Run buttons are under it.](override-button.png)

When you click it, you will have to specify what that 'some' reason is.

![The Override Run dialog, with a box where the reason is typed: a stuck Shift key ended all the "Have you seen it?" steps early.](override-reason.png)

After you click **OK**, you can [prepare the new run](../starting-a-run/index.md) as usual.
Your reason will be recorded together with the new run.

> [!INFO] The first run is still there
> Overriding the limit allows one more run, but it doesn't remove the earlier one.
> The output app will list both of them,
> so you should leave the run you discarded unticked when you [export your runs](../exporting-tables/index.md) or [summarize them](../exporting-run-summaries/index.md).
