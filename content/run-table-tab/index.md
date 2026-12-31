---
title: "Run table tab"
app: hurpsyoutput
subject: output
weight: 95
---

The **Run table** tab of the output app shows you what happened in your runs, trial by trial.
You select [an experiment on the left](../importing-runs/index.md) to see its table.

![The run table of a Stroop test, with one row for each trial. Its columns show the trial, the block, what was shown, whether the response was correct, the reaction time and the participant, and the list of columns is beside the table.](run-table.png)

> [!INFO] All trials are in this table
> This table shows all the trials of the run, including the instructions and the questionnaires.
> The table leaves those out at first,
> and you tick **Instructions and questionnaires** above it [when you want to see them](#you-see-the-answers-to-your-questionnaires).

![The lists and check boxes above the run table. The lists are set to Picked run, One row per trial, Real trials, All trials and Blocks under each other. The Instructions and questionnaires box is ticked, and the Unfinished trials box is not.](lists-above-the-table.png)

With the first two lists above the table, you decide what its rows are:

- **Picked run** shows the run you selected in the [Runs tab](../runs-tab/index.md),
  and **All listed runs** shows all the runs that pass the [filters](../filtering-the-runs/index.md) there.
- **One row per trial** lists the trials, and **One row per click** lists the clicks made in them.

## You choose the trials

You can show the **Real trials**, the [**Fake trials**](../fake-trials/index.md) or both in the table.
You can also limit the table to **Answered trials**, **Correct trials** or **Wrong trials**,
or keep **All trials** in it.

![The open list of trials, with the choices All trials, Answered trials, Correct trials and Wrong trials.](choosing-the-trials.png)

## You choose the columns

You tick the columns you need in the list beside the table.

![The list of columns beside the table. The ticked columns are Participant, Trial number, Block and Stimuli shown, and the Reset button is at the top.](list-of-columns.png)

You drag the heading of a column to move it.

![The headings of the run table while a column is being moved. The Participant column is at the far right, and a gray copy of its heading is over the Block heading.](moving-a-column.png)

When you let go of the heading, the column takes its new place.

![The same table after the move. The Participant column now stands between the Trial and Block columns.](moved-column.png)

You can also double-click a heading to rename it.
The **Reset** button brings back the columns you had at first.

The app keeps your choice of columns for each experiment.
When you [export your tables](../exporting-tables/index.md), the files will have the same columns.

## You see the answers to your questionnaires

The table leaves out your instructions and your [questionnaire trials](../adding-a-questionnaire-trial/index.md),
until you tick **Instructions and questionnaires**.
You will find the answers in the **Questionnaire answers** column, once you tick it in the list of columns.

![The first three rows of a run table. Each row is a questionnaire trial, and the participant's answer is in the Questionnaire Answers column.](questionnaire-answers.png)

## You view the table and preview steps on it

You can look back at the steps of a trial [in the preview panel beside the table](../previewing-steps-in-the-run-table-tab/index.md).

## You arrange the blocks

You can keep your blocks under each other or [put them side by side](../arranging-blocks-in-the-run-table-tab/index.md) to compare them.
