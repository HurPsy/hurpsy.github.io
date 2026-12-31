---
title: "Run table tab"
app: hurpsyoutput
subject: output
weight: 95
---

Once you have [chosen a run in the Runs tab](../runs-tab/index.md), you can open the **Run table** tab of the output app.
It shows the trials of that run, with the columns you ticked in the panel on the right.

![The run table of a Stroop test, with one row for each trial. Its columns show the trial, the participant, the block, the trial in the block, what was shown, whether the response was correct and the reaction time. The lists that choose the rows are above the table, and the panel of columns is on its right.](run-table.png)

## You include the instructions and questionnaires

This table starts with trial 2, because it leaves out your instructions and questionnaires at first.
You can tick **Instructions and questionnaires** above the table to include them.
The trial numbers will then be complete, unless you leave out some trials with the lists above the table.

![The top of the same table with the Instructions and questionnaires box ticked. Trial 1, which shows an instruction and a button, is now above trial 2.](instructions-included.png)

Trial 1 is the instruction of the first block here, so the table lists the names of the text and the button that were on the screen.

## You choose the columns

You can untick the columns you don't need.
For example, you can hide the **Participant** column, because it just repeats the same code in every row.

![The table without the Participant column. The Participant box is not ticked in the panel of columns.](participant-column-removed.png)

If you tick that column again, it comes back at the end of the table.
You can drag its heading to move it to another place.

![The headings of the run table while a column is being moved. The Participant column is at the far right, and a gray copy of its heading is over the Block and Trial In Block headings.](moving-a-column.png)

When you let go of the heading, the column takes its new place.

![The same table after the move. The Participant column now stands between the Trial and Block columns.](moved-column.png)

You can also double-click a heading to rename it.

If you want to start over, you click the **Reset** button next to the **Columns** heading.
It brings back the columns you had at first, in their first order and with their first headings.

![The table after a reset. The Participant column is the first one again, and the Reset button is at the top of the panel of columns.](reset-columns.png)

The app keeps your choice of columns for each experiment.
When you [export your tables](../exporting-tables/index.md), the files will have the same columns.

## You choose the trials

With the first two lists above the table, you decide what its rows are:

- **Picked run** shows the run you chose in the Runs tab,
  and **All listed runs** shows all the runs that pass the [filters](../filtering-the-runs/index.md) there.
  The **Participant** column then tells you whose trial each row is.
- **One row per trial** lists the trials, and **One row per click** lists the clicks made in them.

You can show the **Real trials**, the [**Fake trials**](../fake-trials/index.md) or both in the table.
You can also limit the table to **Answered trials**, **Correct trials** or **Wrong trials**,
or keep **All trials** in it.

![The open list of trials, with the choices All trials, Answered trials, Correct trials and Wrong trials.](choosing-the-trials.png)

## You see the answers to your questionnaires

When you include your [questionnaire trials](../adding-a-questionnaire-trial/index.md) in the table,
you can also see the answers to them.
You will find the answers in the **Questionnaire answers** column, once you tick it in the panel of columns.
The run in this picture is from another experiment, which starts with three questions.

![The run table of another experiment, with the Instructions and questionnaires box and the Questionnaire answers column ticked. The first three rows are questionnaire trials with the participant's answers in the last column, and the instructions under them have no answers.](questionnaire-answers.png)

## You view the table and preview steps on it

You can look back at the steps of a trial [in the preview panel beside the table](../previewing-steps-in-the-run-table-tab/index.md).

## You arrange the blocks

You can keep your blocks under each other or [put them side by side](../arranging-blocks-in-the-run-table-tab/index.md) to compare them.
