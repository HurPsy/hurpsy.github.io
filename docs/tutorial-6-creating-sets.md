# 6. Creating sets

--8<-- "version-warning.md"

The app lets an experiment designer pair visual stimuli with locators,
so the designer decides what will appear where.

## Why use sets?

If the designer paired individual stimuli with locators, though,
that would be more like building individual experiment sessions one by one.
There wouldn't be much variation
beyond shapes or images appearing at different points within a rectangle locator or a grid locator.

Classifying stimuli into sets and choosing individual stimuli randomly from those sets
greatly increases the variation.
Besides, probably all experiments give the participants a task, in order to test a hypothesis.
If this task is a visual search task, for example,
not all participants should search for the same target object.

*Here, we describe how stimulus sets work.
We will later show that locators and modifiers can also have their own sets,
which work in pretty much the same way.*

## How to create sets?

Once some stimulus objects are imported into the experiment pattern or defined in it,
the app automatically creates a "type set" for every different type of stimulus.

![The Stimulus Sets column with the type sets All images and All HTML pages, and the tooltip of the add-subset button on the All images row.](images/tutorial-6/type-sets.png)

However, type sets are dynamic collections of stimulus objects of the same type.
We cannot use them directly as sets to choose from.
Instead, we need to create our own sets from the type sets,
by clicking the button shown above.

The result is a collection that holds the current content of the type set we started from:

![The new Circles set under All images, with its six colored circles in the details panel and the button that turns it into a selection set.](images/tutorial-6/circles-collection.png)

As its details panel says, our new set doesn't keep up with the type set.
A stimulus added to **All images** later joins our set only if we tick it here by hand.

## Adding selection behavior

A set needs to have **pick rules**
to help our experiment pattern produce a greater variety of sessions.
We click the button with the [?] symbol at the bottom
to turn this collection into a **selection set**.

![The details of the target set, with its six circles and its pick rules below them.](images/tutorial-6/target-pick-rules.png)

With this change, our set of "Circles" has turned into a set to pick a target from.
**Stimuli to pick** says how many members the set picks at once.
Our set picks one member, one randomly selected colored circle,
and uses it as the target throughout a session.
In the **Stimulus Sets** list, a grey [?] next to the set's name now shows that it is a selection set.
The **Turn back into a collection** button removes the pick rules again,
as long as no step pattern uses the set.

*That's why we renamed it in a way that shows its new purpose.
We can now use **target** as if it were a stimulus name.
That name refers to the colored circle image that is used as the target
in each of the separate sessions the designer app will export.
With a selection set, we are now designing the experiment as a "pattern".*

## Exclusion set, the collection of non-picks

As soon as we name the object that is picked from a set,
we need a way to reach the objects not picked from the same set.
Only then can we specify how many copies of the target we want to appear in a step,
and make sure the other stimuli in the same step are not targets.

This is the point where we create an **exclusion set** as a mirror of our selection set.
The [−] and [+] buttons in the header of the **Stimulus Sets** panel are for set operations.
The [−] button helps us create the exclusion set we want.

![The Stimulus Sets column with the target set selected, and the tooltip of the set operation buttons in its header.](images/tutorial-6/set-operations-buttons.png)

We click our selection set **target** twice to create its exclusion set.

![The blue banner of the difference or exclusion set operation above the Stimulus Sets list, with the target set highlighted.](images/tutorial-6/exclusion-set-banner.png)

We have instinctively given this set a name that says it doesn't contain the target
(but contains everything else).

![The no-target exclusion set under target, with its pick renewal and the pick order drop-down open, showing the tooltip of Random.](images/tutorial-6/exclusion-set-details.png)

!!! info "Everything else"

    Pay attention to the expression "everything else".
    As we can see, the details panel of an exclusion set does not show any members.
    That's because the set learns its members only when a session is being built.
    The session builder picks one member of the set **target**,
    and the set **no-target** automatically gets all the other members.
    It is the experiment designer's responsibility to make sure
    the original members of the set are the ones that can serve as targets or as non-targets.

## Pick rules

Choosing the right pick rules is at the heart of using sets correctly.
It will take some getting used to,
but here are some hints that may help along the way.

### Pick renewal

We imagined the Colored Circles test experiment as a visual search task,
where the participants indicate how many copies of the target image are present in every trial.
This is why the set **target** picks only one object, and only once for a whole session.

The situation is not the same for the exclusion set of non-targets, though.
Non-targets only accompany the target image, as distractors.
Since every step of a session displays three colored circles,
there may be one or two non-targets in every step.
The set **no-target** needs to give a new pick any time one is needed,
without waiting for the next step, the next trial or the next block to decide on a new pick.
That's why its **pick renewal** stays at **Use**, which is where an exclusion set starts.

### Pick order

This is another source of confusion for those who use sets.
**Random** picks, well, at random.
As its tooltip says, it does not care if it picks the same member more than once for the same step.
We use this choice because we don't mind multiple copies in the same step.

*We would choose **Random, each once** or **Pick-in-Order**
if we wanted to make sure that non-targets don't appear twice or more in one step.
Then, however, we would also have to make sure
that the required number of picks doesn't exceed the members of the set,
or tick **Refresh when it runs out**, so that the set starts again when it runs out.
With **Random**, that box is greyed out, because the set never runs out.*

!!! info "More about sets later"

    This page keeps to what the Colored Circles experiment needs,
    so a few set features wait for later tutorials.
    The T-L Shapes experiment will show how we add and remove members of a set,
    how we make difference sets with the [−] button,
    and how a set picker chooses a whole set for a session.
    The letters experiment, with its letters along a circle,
    will show locator sets and locator set pickers.
    The other pick orders and pick renewal options will come up as those experiments need them.
