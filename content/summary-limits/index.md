---
title: "Limits and several experiments in a summary"
app: hurpsyoutput
subject: output
weight: 150
draft: true
---

When you [export run summaries](../exporting-run-summaries/index.md) from the output app,
you can leave out some reaction times or participants,
and you can bring several experiments together in one sheet.
You do both in the **Summaries** window.

## You limit the reaction times

You open **Limits on reaction times and participants** to see the boxes for the limits.
A box you leave empty sets no limit.

- **Shortest reaction time (ms)** leaves out the reaction times below your number.
- **Longest reaction time (ms)** leaves out the reaction times above your number.
- **At most this many SDs from the mean** leaves out the reaction times that are too far from the mean.
  This is the participant's own mean, unless you tick **SDs of the whole group**.

Here is [what you should know about reaction times](../what-you-should-know/index.md#timing-and-reaction-times)
before you choose your limits.

## You leave out participants

The other boxes leave out all the trials of a participant:

- **Participants: at least this % correct** leaves out the participants who gave too few correct responses.
- **Participants: % correct at most this many SDs below the group** compares each participant with the others.
- **Participants: mean reaction time at least (ms)** leaves out the participants who were too fast on average.

A note in the window tells you who was left out, and why.

## You bring several experiments together

You tick the experiments you need under **EXPERIMENTS**.
Their participants will be in one sheet, and its **Experiment** column tells you which experiment each of them comes from.

You can [save your choices as a recipe](../exporting-run-summaries/index.md), together with your limits.
