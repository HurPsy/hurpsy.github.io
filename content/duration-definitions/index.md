---
title: "Duration definitions"
app: hurpsydesign
subject: durations
weight: 10
---

A **duration definition** gives a name to the time a step stays on the screen.
In the design app, you define the durations once for a block pattern,
and its step patterns [choose among them](../choosing-a-duration-for-a-step-pattern/index.md) by their names.
If you change a definition later, every step pattern that uses it follows the change.

## You open the panel

You select your block pattern, open **Block pattern details**,
and click **Duration Definitions**.

![The details of Block-1, with the closed Duration Definitions panel and its tooltip.](open-duration-definitions.png)

## You add a definition

You click **+ New duration**, and then you give your definition a name and a duration.
You set all durations in milliseconds,
and the run app rounds them to the nearest screen refresh.

![The open Duration Definitions panel without any definitions, and the tooltip of the New duration button.](new-duration.png)

## You choose the kind of duration

You can define two kinds of durations:

- A [fixed duration](../fixed-durations/index.md) is the same for every step that uses it.
- A [random duration](../random-durations/index.md) varies within the range you specified,
  so it will be different for each step that uses it.

You could also define a duration that [waits for a response](../waiting-for-a-response/index.md),
but that would be redundant:
the design app makes a step without a duration wait until a response.

You can choose the duration that new definitions start with in the [library settings](../library-settings/index.md).
