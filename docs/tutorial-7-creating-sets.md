# 7. Creating sets

--8<-- "version-warning.md"

In the previous tutorial, we paired individual stimuli with locators,
so we decided what would appear where.

## Why use sets?

However, an experiment designer will probably not pair individual
stimuli directly with locators.
That would be more like building individual experiment sessions
one by one.

Classifying stimuli into sets and choosing individual stimuli
randomly from those sets greatly increases the variation.
Besides, probably all experiments give the participants a task, in order to test a hypothesis.
If this task is a visual search task, for example,
not all participants should search for the same target object.

## How to create sets?

This is how the **Stimulus Sets** panel looks before we create any sets:

![The empty Stimulus Sets column, with the tooltip of the New set button in its header.](images/tutorial-7/before-creating-sets.png)

The button **[ &middot; ]** is for creating a new set.
We click on that one to create a set of all the circle images.

![The New set pane with the name Circles typed in, the six image stimuli ticked, and the tooltip of the Make new set button.](images/tutorial-7/circles-collection.png)

We now have an appropriately named collection of the circle images
we will use in the test.

!!! info "Why not pick from Circles directly?"

    We could turn this collection into a selection set
    to pick the target from,
    but we should resist the temptation.
    In case we add more images to serve as visual stimuli,
    and/or we decide to limit the target options,
    this intermediate collection of all stimuli
    will make our set operations easier.

Instead, we create a copy of this set, by clicking on the
add-subset button **[ &middot; ]** of the **Circles** collection.
We name this new subset **target**.

![The Stimulus Sets column with the target set under Circles, and the details of target with its six circles and the button that turns it into a selection set.](images/tutorial-7/target-set.png)

## Adding selection behavior

Now, we click on the button that will turn **target** into a **selection set**.

![The details of the target set, with the tooltip of the button that turns it into a selection set.](images/tutorial-7/turn-target-into-selection-set.png)

With the pick rules **target** now has,
it will instruct the session builder
to pick one member randomly for each session.
The set name **target** will substitute for that random pick
throughout the experiment pattern definitions.

![The details of the target selection set, with its six circles and its pick rules below them.](images/tutorial-7/target-pick-rules.png)

## Exclusion set, the collection of non-picks

Now, we just need another set name to substitute for the circle
images not picked as the target.
Then the sessions from our experiment pattern
will have an even greater variety of stimulus combinations
without us actually pairing locators with individual stimuli.

For that, we use the set difference operation button **[]−[]**
and create an **exclusion set** based on our set **target**:

![The Stimulus Sets column with the target set selected, and the tooltip of the difference or exclusion set button in its header.](images/tutorial-7/set-operations-buttons.png)

We click our selection set **target** twice to create its exclusion set.

![The blue banner of the difference or exclusion set operation above the Stimulus Sets list, asking for the first click on a collection.](images/tutorial-7/exclusion-set-banner1.png)

![The same banner after the first click on target, asking for a second click on it to make its exclusion set.](images/tutorial-7/exclusion-set-banner2.png)

We have instinctively given this set a name that says it doesn't contain the target
(but contains everything else).

![The no-target exclusion set under target, with its pick renewal and the pick order drop-down open, showing the tooltip of Random.](images/tutorial-7/exclusion-set-details.png)

!!! info "Everything else"

    The details panel of an exclusion set does not show any members,
    because the set learns its members only when a session is being built.
    The session builder picks one member of the set **target**,
    and the set **no-target** automatically gets all the other members.

## Pick rules

Choosing the right pick rules is at the heart of using sets correctly.

The set **target** picks only one object, and only once for a whole session,
because the participants look for the same target in every trial.
Non-targets only accompany the target image, as distractors,
and a step may have one or two of them.
That's why the **pick renewal** of **no-target** stays at **Use**,
so the set gives a new pick any time one is needed.

Its **pick order** is **Random**.
As its tooltip says, the same stimulus can come up again,
and this may even happen within the same step.
We use this choice because we don't mind multiple copies in the same step.

## Using sets in step patterns

We can now use the names of our sets on the cards of a step pattern,
in place of individual stimuli.
We named a trial pattern and its step **single-target-left**,
because their steps show the single target on the left.
We drag **target** onto the card of the **left** locator,
and **no-target** onto the cards of **center** and **right**.
The rows on the cards sum up each pairing.
The target is one pick, kept all session,
and each copy of no-target takes a random member of the set.

![The single-target-left step pattern pairing target with left and no-target with center and right, next to the Stimulus Sets in the Stimuli list.](images/tutorial-7/step-pattern-with-sets.png)

With the use of set names instead of the names of individual stimuli,
this one step pattern can be the basis for quite a number of
actual session steps with distinct combinations of circle images.
