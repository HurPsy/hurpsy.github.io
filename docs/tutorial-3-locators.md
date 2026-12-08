# 3. Locator definitions

--8<-- "version-warning.md"

A **locator** assigns a location to the stimulus paired with it.

## Point locators

A **point locator** is the simplest kind.
It assigns its own screen coordinates as the stimulus location,
like this one used in the Colored Circles test experiment:

![The Locators list with three point locators and "left" selected, and its details beside the list.](images/tutorial-3/point-locators.png)

!!! info "The coordinate system"
    HurPsy apps use millimeters to specify coordinates
    on a two-dimensional, right-handed coordinate system
    (where X grows to the right and Y grows upward, as in school geometry,
    while most computer screens count Y downward from their top-left corner)
    with its origin at the center of the computer screen.

In the preview, this is how the three point locators assign their locations
to the colored circle images paired with them:

![An orange, a yellow and a blue circle side by side on a gray background, each at the place of one point locator.](images/tutorial-3/point-locators-preview.png)

## Rectangle locators

A **rectangle locator** is a more advanced type of locator.
It comes with extra properties, like its dimensions
and the separation limits for the stimuli displayed inside it:

![The details of a rectangle locator, with its position, its size, and its minimum and maximum separation.](images/tutorial-3/rectangle-locator.png)

It can assign randomized locations to more than one stimulus over a rectangular area,
so that the designer can define one pattern for more than one session step.

<div class="grid" markdown>

![The first step of a trial, where the rectangle locator has scattered the T and L shapes.](images/tutorial-3/rectangle-locator-step-1.png)

![The second step of the same trial, where the rectangle locator has scattered the T and L shapes to different places.](images/tutorial-3/rectangle-locator-step-2.png)

</div>

## Arc locators

An **arc locator** is another advanced type of locator.
It can arrange more than one visual stimulus over points spread along an arc,
which can be a complete circle:

![The details of an arc locator that forms a full circle, with its numbered points listed at the bottom.](images/tutorial-3/arc-locator.png)

This is how the arc locator above arranged some letters with circular backdrops
along the circle it formed:

![Twelve letters in white circles, evenly spaced around a circle at the center of the screen.](images/tutorial-3/arc-locator-preview.png)

## Grid locators

A **grid locator** with a given number of rows and columns
will arrange more than one stimulus within its cells.
It will even allow some random jitter while locating the stimuli.

![The details of a grid locator, with its position, its numbers of columns and rows, its cell size and its jitter.](images/tutorial-3/grid-locator.png)

Here is how it has placed some geometric shapes:

![Twenty black polygons placed in the cells of a grid of four rows and five columns.](images/tutorial-3/grid-locator-preview.png)

!!! info "Previews of session steps"
    The screenshots of stimuli on the screen come from previews of session steps.
    That is why they display extra details, like the stimulus names,
    which would not appear in actual run sessions.
