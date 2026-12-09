# 8. Previewing a session and copying patterns

--8<-- "version-warning.md"

In this tutorial, we continue our work on "Test-1.hurpsyexp",
our hand-built copy of the Colored Circles test experiment,
in the **HurPsyDesign** interface.
We will build a first session and then add more trial patterns
to the experiment pattern.

## Previewing a session

Our experiment pattern now has just one trial pattern, **single-target-left**,
with a single step, but that's enough to build a session.
We click the button that builds sessions from the experiment,
and the **Sessions of Test-1** window opens with **Session 1**.
The tree shows the block, the trial and the step,
together with the three images picked for the step.
The notes above the tree say that the session has no
end-of-session trial yet,
and we will come back to fix that in a later tutorial.

![The Sessions of Test-1 window with Session 1: a note about the missing end-of-session trial, and a tree of Block 1, Trial 1 single-target-left and Step 1 with yellow, orange and green.](images/tutorial-8/building-a-session.png)

With **Click run**, we can see a step as a participant would see it,
with the target circle (yellow) on the left and
two non-target circles in the middle and on the right.

![The yellow circle on the left, the orange circle in the middle and the green circle on the right, on a gray background.](images/tutorial-8/previewing-the-step.png)

The same warning greets us in the list of validation problems
when we open our file again.
We will ignore it for now.
*We promise, we will eventually add the missing trial, and fix it.*

![The message listing the validation problem found when the experiment was opened: the session ends without an end-of-session trial.](images/tutorial-8/validation-problems.png)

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

!!! info "Screenshot to be retaken"

    This screenshot still shows the old set name **notarget** and the old set icons.

![The single-target-right step pattern with no-target on all three cards, and a set being dropped on the right card to replace no-target.](images/tutorial-8/changing-copied-step.png)

We keep using the copying feature to also produce
trial (and step) patterns that display two or three targets,
while being extra careful with names and locator-stimulus pairs.

We then decide on use counts for the trial patterns:

!!! info "Screenshot to be retaken"

    This screenshot still shows the old set name **notarget** and the old set icons.

![Block-1 with seven trial patterns and their use counts, the triple-target-left-center-right step pattern pairing target with all three locators, and the tooltip of the button that raises the use count.](images/tutorial-8/trial-pattern-use-counts.png)

We can raise and lower the use counts of trial patterns
with the − and + buttons that appear when the mouse pointer
hovers on the number box.
Those numbers say how many session trials
must be built from these patterns.
*Yes, setting these numbers before copying the trial patterns
would have made the job easier.*
