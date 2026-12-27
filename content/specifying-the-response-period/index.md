---
title: "Specifying the response period for a trial pattern"
app: hurpsydesign
subject: patterns
weight: 50
---

A [trial pattern](../adding-a-trial-pattern/index.md) in the design app needs a **response period**,
if it will accept [responses](../responses/index.md) (from the keyboard, or from mouse clicks).

![The step pattern list of the trial pattern single-target-left, with the two response period markers under it and the tooltip of the start marker.](no-response-period-yet.png)

You will specify the period by shifting the start marker
to the first step which should accept responses,

![The start marker being dragged, with a line above the step pattern showing its new place.](dragging-the-start-marker.png)

and you end up with your single step pattern bracketed by the response period markers.

![The step pattern single-target-left between the start marker and the end marker of the response period.](response-period-set.png)

From now on, every session trial based on this trial pattern
will be accepting responses in the single step built from its step pattern.
Reaction times count from the start of this period.
The next thing you do is to [specify which responses are accepted](../specifying-accepted-responses/index.md).
You can also decide whether the period [ends on a response](../ending-the-response-period-on-a-response/index.md).
