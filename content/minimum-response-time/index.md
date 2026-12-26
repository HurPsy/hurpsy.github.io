---
title: "Minimum response time"
app: hurpsydesign
subject: experiment-details
weight: 20
---

A response that comes too early may not be a real answer.
With **Minimum response time (ms)** in the [experiment details](../experiment-details/index.md) of the design app,
you decide how early is too early.
Response times are read at screen refreshes, so they may be up to one refresh too long (about 17 ms at 60 Hz),
and the keyboard or mouse adds a delay that the app can't see.

Here is [what you should know about reaction times](../what-you-should-know/index.md#timing-and-reaction-times).

![The Minimum response time box, with its tooltip.](minimum-response-time.png)

A faster response is recorded separately, and your participant can still answer.
You can also set a different minimum for a [block pattern](../adding-a-block-pattern/index.md).
