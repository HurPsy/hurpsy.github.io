# 6. Building the experiment pattern

--8<-- "version-warning.md"

We can now show how to build an experiment pattern,
by rebuilding the Colored Circles test experiment in the **HurPsyDesign** app.
We only need to add some locators,
which we will pair with visual stimuli in step patterns.
The locators give the visual stimuli paired with them
their places on the screen.

## Adding point locators

We add locators from the drop-down menu of the **Add a locator** button:

![The Locators column with the drop-down menu of the Add a locator button opened, listing the point, rectangle, screen, arc and grid locator options.](images/tutorial-6/add-locator-menu.png)

Once we add one point locator, for example,
we can add more point locators by pressing
the little plus button on the right of
the category label.

Locators are not loaded from files,
so the app assigns some initial names
made up of the locator's type and a random code,
instead of using a file name for that purpose.

We will need to double-click and edit those initial names,
if we want to give them names we can remember.

![The Locators column with left, center and the new point locator being renamed right, the tooltip of the Add a point locator button, and the details of the new locator.](images/tutorial-6/add-point-locator.png)

## Creating a block pattern

We now switch to the **Experiment Pattern** view
and add the first block pattern.

![The Experiment Pattern view with an empty Block patterns column and the tooltip of the Add a block pattern button.](images/tutorial-6/add-block-pattern.png)

We have given this block a rather generic name.
It is good enough until we think of a meaningful one
that gives an idea of the block's contents.
Then we can add a trial pattern to this block.

![The Block-1 block pattern with no trial patterns yet, and the tooltip of the button that adds a trial pattern to the end of the block.](images/tutorial-6/add-trial-pattern.png)

After we add a trial pattern,
and a step pattern inside that trial pattern,
we can open the **Locators** tab on the right.
There we add the locators
that the session steps built from this pattern will use.

![A step pattern with cards for the left, center and right locators waiting for stimuli, next to the open Locators list.](images/tutorial-6/step-pattern-locators.png)

Afterwards, we can open the **Stimuli** tab
and drag and drop the colored circle images
we want to pair with the three point locators.
We can also click a locator's card to make it the active card,
and then simply click the stimulus we want to pair with that locator.

!!! info "Dropping stimuli on a card"
    Each card holds a locator and a row for each stimulus that goes with it.

    - A stimulus dropped on a blank row goes with that card's locator.
    - A stimulus dropped on the card's title bar is added as one more row.
      A point locator shows only one stimulus,
      but rectangle, arc and grid locators can show several.
    - A stimulus dropped on a filled row replaces the stimulus already there.
    - Only a locator can start a new card,
      so the empty space below the cards does not take a stimulus.

We can create more trial and step patterns
and give them names that indicate their contents.
We can also set a trial pattern's use count,
which says how many session trials should be built from that pattern.

![Block-1 with the trial patterns rgb-trials and opy-trials, the opy-step step pattern pairing orange, purple and yellow with the three locators, and the tooltip of the button that raises the use count.](images/tutorial-6/trial-use-counts.png)

!!! info "Step pattern use counts"

    A step pattern also has a use count.
    It says how many session steps built from that pattern
    go into *each* session trial built from its trial pattern.
    We only need it in experiments whose session trials have more than one step.
