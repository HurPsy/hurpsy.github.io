---
title: "Duration definitions"
app: hurpsydesign
---

A **duration definition** gives a name to the time a step stays on the screen.
In **HurPsyDesign**, you define the durations once for a block pattern,
and its step patterns choose among them by their names.
If you change a definition later, every step pattern that uses it follows the change.

## You open the panel

You select your block pattern, open **Block pattern details**,
and click **Duration Definitions**.

![The details of Block-1, with the closed Duration Definitions panel and its tooltip.](open-duration-definitions.png)

## You add a definition

You click **+ New duration**, and then you give your definition a name and a duration.
You set all durations in milliseconds.

![The open Duration Definitions panel without any definitions, and the tooltip of the New duration button.](new-duration.png)

## You wait for a response

When you set the duration to 0, the step has no time limit and waits for a response.

![The definition waits-response in the Duration Definitions panel.](waits-for-response.png)

## You set a fixed duration

When you set a single duration, every step that uses the definition takes the same time.

![The definition display-step under waits-response, and the tooltip of the button that adds an upper limit.](fixed-duration.png)

## You set a range

When you click the button with the two-way arrow, you can add an upper limit.
Each step then gets a random duration between the two limits,
so your participants can't guess exactly when the next step will come.

![The definition jittered-fixation with its lower limit and, on a second line, its upper limit.](duration-range.png)
