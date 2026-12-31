---
title: "Run table tab"
app: hurpsyoutput
subject: output
weight: 95
---

The **Run table** tab of the output app shows you what happened in your runs, trial by trial.
You select [an experiment on the left](../importing-runs/index.md) to see its table.

![The Run table tab, with one row for each trial of the picked run. The lists that choose the rows are above the table, and the list of columns is beside it. The preview panel is folded into a narrow strip on the right, with a tooltip that offers to show it.](folded-preview.png)

You can keep the preview panel folded like this, so that your table has more room.
When you want to see what was shown in a trial, you click the strip on the right to open the panel.
The **»** button at the top of the panel folds it again.

![The open preview panel. The shapes in a step of the third trial are at the top, and the steps of that trial and the list of trials are below them.](open-preview.png)

With the first two lists above the table, you decide what its rows are:

- **Picked run** shows the run you selected in the [Runs tab](../runs-tab/index.md),
  and **All listed runs** shows all the runs that pass the [filters](../filtering-the-runs/index.md) there.
- **One row per trial** lists the trials, and **One row per click** lists the clicks made in them.

## You choose the columns

You tick the columns you need in the list beside the table.

- You drag the heading of a column to move it.
- You double-click a heading to rename it.
- **Reset** brings back the columns you had at first.

The app keeps your choice of columns for each experiment.
When you [export your tables](../exporting-tables/index.md), the files will have the same columns.

## You choose the trials

You can limit the table to **Answered trials**, **Correct trials** or **Wrong trials**,
or keep **All trials** in it.

![The open list of trials, with the choices All trials, Answered trials, Correct trials and Wrong trials.](choosing-the-trials.png)

## You compare the blocks

Your blocks are listed under each other at first.

![The run table of a Stroop test with the blocks under each other. The last trials of the Word Block are followed by the first trials of the Color Block.](blocks-under-each-other.png)

When the table has one row per trial, you can also put the blocks side by side,
so that every block gets its own copy of the columns.
You have three ways to line them up:

- **Side by side, by what was shown** puts the trials that showed the same thing in the same row.
- **Side by side, combined** brings together all the trials that showed the same thing,
  and gives you the mean reaction time of the correct ones,
  the number of correct responses and the number of trials in each block.
- **Side by side, by place in the block** puts the first trials of the blocks in the same row,
  then the second trials, and so on.

![The same run with its blocks side by side, combined. Each row stands for a word and its color, and the results of the Word Block and the Color Block are next to each other.](blocks-side-by-side.png)

## You see the answers to your questionnaires

The table leaves out your instructions and your [questionnaire trials](../adding-a-questionnaire-trial/index.md),
until you tick **Instructions and questionnaires**.
You will find the answers in the **Questionnaire answers** column, once you tick it in the list of columns.

![The run table with the Instructions and questionnaires box ticked. The first three rows show the answers to the questionnaires, the next rows are the instructions, and the other trials follow them.](questionnaire-answers.png)
