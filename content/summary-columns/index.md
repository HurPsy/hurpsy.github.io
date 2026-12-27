---
title: "Columns you can export in a summary"
app: hurpsyoutput
subject: output
weight: 140
---

When you [export run summaries](../exporting-run-summaries/index.md) from the output app,
you choose the columns of your summary from the list on the left of the **Summaries** window.

![A part of the list of columns, with a plus button next to each of them.](columns-list.png)

The list shows only the columns that your runs have some values for,
so you will probably see fewer columns than there are on this page.

The **+** button next to a column lets you choose what to do with it.
In the tables below, the last column tells you which choice is helpful:

- **Separate** means that you can get separate results for each value of the column,
  or use only the trials with certain values.
- **Calculate** means that you can calculate a mean, a median or another statistic.
  This works only for numbers and for yes/no columns.
  The mean of a yes/no column is the share of yes, and its sum is the number of yes.
- **Both** means that either choice can be helpful.

The heading is the name you will see in the exported file.
The heading of a calculated column combines the statistic, the column and the trials it was taken from,
as in `Mean_RT_Correct`.

> [!INFO] What a summary leaves out
> A summary doesn't include instructions, messages, questionnaire trials or unfinished trials.
> You won't find the participant in the list of columns, because each participant always has a row in the summary.

## Run

| Column | Heading | What it tells you | Helpful for |
| --- | --- | --- | --- |
| **Start of the run** | `Started` | The date and time the run started | Separate |
| **Computer** | `Computer` | The computer that packed the files of the run | Separate |
| **Kind of run** | `RunMode` | `ActualRun` for the run of a participant, `SpeedRun` or `ClickRun` for a [test run](../test-runs/index.md), `Simulated` for a [robot run](../robot-runs/index.md) | Separate |
| **How the run ended** | `RunStatus` | `Completed`, `Aborted` if it was stopped on purpose, `Crashed` if there was an error, `Running` if it was cut off | Separate |
| **Experiment version** | `ExperimentVersion` | A short code that changes when the experiment changes | Separate |
| **Order of the blocks** | `BlockOrder` | The order this participant got, such as "Words > Colors" | Separate |

## Place in the session

| Column | Heading | What it tells you | Helpful for |
| --- | --- | --- | --- |
| **Trial number** | `Trial` | The number of the trial in the whole run, counting instructions and messages | Separate |
| **Block** | `Block` | The name of the block, which is numbered if its pattern is used more than once | Separate |
| **Position of the block** | `BlockPosition` | 1 for the first block, 2 for the second, and so on | Separate |
| **Trial in the block** | `TrialInBlock` | The number of the trial within its block | Separate |
| **Trial pattern** | `PatternName` | The name of the trial pattern | Separate |

## What was shown

Most of these columns describe the first step that takes a response, or the last step if none does.
**Target present**, **Steps planned** and **Steps shown** describe the whole trial.

| Column | Heading | What it tells you | Helpful for |
| --- | --- | --- | --- |
| **Stimuli shown** | `StimulusShown` | The names of the stimuli, with the number of copies, such as "L x7, T" | Separate |
| **Modifiers** | `Modifiers` | The names of the modifiers, such as the color of a word | Separate |
| **Number of stimuli** | `SetSize` | How many stimuli were on the screen, which is the set size in visual search | Separate |
| **Target present** | `TargetPresent` | Yes if the trial has a correct response to give, no if holding back is correct | Separate |
| **Steps planned** | `StepsPlanned` | The number of steps in the trial | Both |
| **Steps shown** | `StepsShown` | The number of steps that appeared, which is smaller if a response ended the trial early | Both |
| **Set of the stimuli** | `PickedFromSet` | The sets the stimuli were picked from | Separate |
| **Locators** | `Locators` | The locators that placed the stimuli | Separate |
| **Places of the stimuli (mm)** | `Locations` | Each stimulus with its X and Y from the middle of the screen, where Y points up | Separate, rarely |

## Answer

| Column | Heading | What it tells you | Helpful for |
| --- | --- | --- | --- |
| **Correct** | `Correct` | Yes or no; the mean is the proportion correct | Both |
| **Reaction time (ms)** | `RT` | The time from the start of the response period to the response | Calculate |
| **Reaction time (s)** | `RT_Seconds` | The same time in seconds | Calculate |
| **Answered** | `Answered` | Whether a response was given; the mean is the response rate | Both |
| **Answered in step** | `AnsweredInStep` | The number of the step on the screen when the response came | Separate |
| **Time within the answer step (ms)** | `TimeInStep` | The response time from the start of that step, which differs from the reaction time if the response came in a later step | Calculate |
| **Too-fast responses** | `TooFastResponses` | The number of responses before the [minimum response time](../minimum-response-time/index.md), which never decide the trial | Calculate |
| **First too-fast time (ms)** | `FirstTooFastTime` | The time of the first too-fast response | Calculate |
| **Response given** | `ResponseGiven` | The name of the response the participant gave | Separate |
| **Key pressed** | `KeyPressed` | The key that answered the trial, named by its position on the keyboard | Separate |
| **Correct response** | `CorrectResponse` | The name of the correct response | Separate |
| **Correct key** | `CorrectKey` | The key that was correct for this participant, including any key swap | Separate |
| **Judged again here** | `JudgedAgain` | Yes if the run left the trial unjudged and the output app judged it | Separate |

## Click

Most of these columns describe the click that answered the trial.
**Number of clicks** and **Clicks on empty places** count all the clicks in the trial.

| Column | Heading | What it tells you | Helpful for |
| --- | --- | --- | --- |
| **Click X (mm)** | `ClickX` | The distance to the right (+) or left (−) of the middle of the screen | Calculate |
| **Click Y (mm)** | `ClickY` | The distance above (+) or below (−) the middle of the screen | Calculate |
| **Click landed on** | `ClickLandedOn` | "correct stimulus", "incorrect stimulus" or "empty place" | Separate |
| **Stimulus clicked** | `StimulusClicked` | The name of the clicked stimulus | Separate |
| **Set clicked** | `SetClicked` | The set the clicked stimulus was picked from | Separate |
| **Locator clicked** | `LocatorClicked` | The locator that placed the clicked stimulus | Separate |
| **Number of clicks** | `ClickCount` | All the clicks in the trial, whether they were taken as a response or not | Calculate |
| **Clicks on empty places** | `ClicksOnEmptyPlaces` | The clicks that landed on no stimulus | Calculate |

## Timing

| Column | Heading | What it tells you | Helpful for |
| --- | --- | --- | --- |
| **Late frames** | `LateFrames` | The screen refreshes that came late during the trial; 0 is ideal | Both |
| **Trial shown for (ms)** | `ShownFor` | The time from the first step appearing to the last one leaving | Calculate |
| **Trial shown at (ms)** | `ShownAt` | The time the trial appeared, from the start of the run | Calculate, rarely |
