# 8. Copying patterns and previewing a session

--8<-- "version-warning.md"

In this tutorial, we continue our work on "Test-1.hurpsyexp",
our hand-built copy of the Colored Circles test experiment,
in the **HurPsyDesign** interface.
We will add more trial patterns to the experiment pattern
and then build a first session.

## Copying trial and step patterns

A trial pattern or a step pattern can easily be copied
by dragging its icon while pressing the Ctrl key on the keyboard.

![The single-target-left trial pattern with the tooltip that says how to rename it and how to copy it with a Ctrl+drag of its icon.](images/tutorial-8/ctrl-drag-tooltip.png)

We use this feature to create two more trial patterns
which will also show a single target image on their steps,
but on the other two point locators.

![Block-1 with the trial patterns single-target-left, single-target-center and single-target-right, the last one being renamed.](images/tutorial-8/single-target-copies.png)

Well, renaming the new trial patterns will not be of much use
until we also rename the single steps they contain.
We also need to change the locator-stimulus pairings
to fit the names we chose for the step patterns.

Here, for example, we are switching the stimulus
paired with the point locator **right** from **no-target** to **target**:

![The single-target-right step pattern with no-target on all three cards, and a set being dropped on the right card to replace no-target.](images/tutorial-8/changing-copied-step.png)

We keep using the copying feature to also produce
trial (and step) patterns that display two or three targets,
while being extra careful with names and locator-stimulus pairs.

We then decide on use counts for the trial patterns:

![Block-1 with seven trial patterns and their use counts, the triple-target-left-center-right step pattern pairing target with all three locators.](images/tutorial-8/trial-pattern-use-counts.png)

We can raise and lower the use counts of trial patterns
with the − and + buttons that appear when the mouse pointer
hovers on the number box.
Those numbers say how many session trials
must be built from these patterns.
*Yes, setting these numbers before copying the trial patterns
would have made the job easier.*

## Building a session

When we check the experiment pattern,
the validation panel warns us that the session ends
without an end-of-session trial.
We will ignore it for now.
*We promise, we will eventually add the missing trial, and fix it.*

![The validation panel with one warning about Block-1: the session ends without an end-of-session trial.](images/tutorial-8/validation-problems.png)

After adding all our trial patterns with their step patterns,
we can build a session with the relevant choice in the **Session** menu
or by clicking the toolbar button.

What we see is a dialog with the summary of a session.
It opens on the **Overview** tab,
under a note with the same warning about the missing end-of-session trial.

![The Sessions of Test-1 window with Session 1: a note about the missing end-of-session trial, and the Overview tab with the screen, block, trial and stimulus counts and the picks of the target and no-target sets.](images/tutorial-8/building-session.png)

By clicking the **Trials** tab,
we can also preview the trials and steps
built from the patterns we defined so far,
and we see the warning about the end-of-session trial once more.

![The Trials tab with the last trials of the session, each with the name of its trial pattern, and a highlighted line at the end saying that there is no end-of-session trial.](images/tutorial-8/previewing-session.png)

The **Click run** button of the dialog lets us preview
a whole session by clicking through the steps.
Here is the preview of a step which shows the blue target
on the left point:

![A blue circle on the left, a yellow circle in the middle and a purple circle on the right, on a gray background.](images/tutorial-8/blue-target-left.png)
