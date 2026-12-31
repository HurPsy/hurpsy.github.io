---
title: "Fake trials"
app: hurpsydesign
subject: patterns
weight: 175
---

Some trials serve a special purpose and shouldn't count in your response statistics.
A [trial that ends the session](../special-ending-trials/index.md) is one of them,
because your participant only presses a key to leave.
In the design app, you tick **Fake trial** in the details of such a [trial pattern](../adding-a-trial-pattern/index.md).

![The trial pattern end-of-session, selected in the list of Block-1, with the Fake trial box ticked in its details and the tooltip of the box, which says that the trial is not counted in the statistics.](../special-ending-trials/end-of-session-trial.png)

A fake trial pattern has a dashed icon and a slanted name, so you can easily tell it from the others.

You can also mark trials that look just like the regular ones.
Training trials are a good example:
your participants respond to them as usual, but they are still learning the task.

The responses to fake trials are recorded like all the others,
but the output app keeps them out of the statistics of your real trials.
You can look at the statistics of fake trials separately.
You can also [list them by themselves](../run-table-tab/index.md#you-choose-the-trials) in the run table.
