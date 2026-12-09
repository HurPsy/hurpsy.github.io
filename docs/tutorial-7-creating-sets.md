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

Once some stimulus objects are imported into the experiment pattern or defined in it,
the app automatically creates a "type set" for every different type of stimulus.

![The Stimulus Sets column with the type sets All images and All HTML pages, and the tooltip of the add-subset button on the All images row.](images/tutorial-7/type-sets.png)

However, type sets are dynamic collections of stimulus objects of the same type.
We cannot use them directly as sets to choose from.
Instead, we need to create our own sets from the type sets,
by clicking the button shown above.

The result is a collection that holds the current content of the type set we started from:

![The new Circles set under All images, with its six colored circles in the details panel and the button that turns it into a selection set.](images/tutorial-7/circles-collection.png)

## Adding selection behavior

A set needs to have **pick rules**
to help our experiment pattern produce a greater variety of sessions.
We click the button with the [?] symbol at the bottom
to turn this collection into a **selection set**.

![The details of the target set, with its six circles and its pick rules below them.](images/tutorial-7/target-pick-rules.png)

With this change, our set of "Circles" has turned into a set to pick a target from,
so we renamed it **target**.
**Stimuli to pick** says how many members the set picks at once.
Our set picks one randomly selected colored circle
and uses it as the target throughout a session.
In the **Stimulus Sets** list, a grey [?] next to the set's name now shows that it is a selection set.

## Exclusion set, the collection of non-picks

As soon as we name the object that is picked from a set,
we need a way to reach the objects not picked from the same set.
Only then can we make sure the other stimuli in the same step are not targets.

This is the point where we create an **exclusion set** as a mirror of our selection set.
The [−] button in the header of the **Stimulus Sets** panel helps us create it.

![The Stimulus Sets column with the target set selected, and the tooltip of the set operation buttons in its header.](images/tutorial-7/set-operations-buttons.png)

We click our selection set **target** twice to create its exclusion set.

![The blue banner of the difference or exclusion set operation above the Stimulus Sets list, with the target set highlighted.](images/tutorial-7/exclusion-set-banner.png)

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
As its tooltip says, it does not care if it picks the same member more than once for the same step.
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

!!! info "More about sets later"

    We will show how to use the other pick orders and pick renewal options,
    as well as the set operations,
    in later tutorial pages that draw on other test experiments.
