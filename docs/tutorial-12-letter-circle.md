# 12. Letters around a circle

--8<-- "version-warning.md"

In this tutorial, we are going to build a test experiment
that displays letters around a circle,
which we will define as an arc locator.

A participant sitting through a session of this experiment
will click on the target letter **A**,
which can be on any of four preferred points on the circle.

## The letter circle

We start by defining the **LetterCircle** as an arc locator.
It is centered at the screen center,
and it has 12 points around its circumference.
Since we wanted its top point to be point #1,
we set its **Start angle** as +90 degrees.

![The Locators column with LetterCircle under Arc locators, and its details with its center, radius, start angle, number of points and the numbered point tiles.](images/tutorial-12/letter-circle.png)

## Preferred target locations

The points around this circle are actually point locators,
and we can form a set from them.
We name this set **Circle points**,
and from it we make a subset of four preferred locations for our target letter.

![The Circle points set with four of its twelve points ticked for a new subset named target-loc.](images/tutorial-12/target-locations-subset.png)

We turn this subset into a selection set,
which will give one point locator for the target location in every trial.
The picks will be random,
but they will not repeat until the set is exhausted.
Then the set will refresh and give out its four points again
until the next refresh.

![The details of the target-loc selection set with its four points and its pick rules.](images/tutorial-12/target-locations-pick-rules.png)

## Letters

In this experiment, we defined 16 text stimuli as single letters,
and we added one more text stimulus to serve as the end-of-session message.
*Yes, this time we are prepared for an end-of-session trial.*

We select the single-letter stimuli to build a set named **Letters**.

![The New set pane with the name Letters typed in, the single letters ticked under Text stimuli, and the end-of-session text left unticked.](images/tutorial-12/letters-subset.png)

We will use the Letters set only as a collection.
From this set of letters, we extract four selection sets:
target, pointed-letters, round-letters and straight-letters.

![The target selection set under Letters, with the letter A as its only member and its pick rules.](images/tutorial-12/target-set.png)

<div class="picture-row" markdown>
<div markdown>
**pointed-letters**

![The pointed-letters selection set with its five letters and its pick rules.](images/tutorial-12/pointed-letters-set.png)
</div>
<div markdown>
**round-letters**

![The round-letters selection set with its five letters and its pick rules.](images/tutorial-12/round-letters-set.png)
</div>
<div markdown>
**straight-letters**

![The straight-letters selection set with its five letters and its pick rules.](images/tutorial-12/straight-letters-set.png)
</div>
</div>

## Click responses

A participant must click on the target letter A in all trials,
so we define a click response associated with the target letter's set.

![The Responses column with click-target selected under Click responses, and its details with the target set chosen as its target.](images/tutorial-12/click-target-response.png)

*We are associating this click response with the set rather than with the letter A,
because a later version of the experiment can identify another letter as the target.*

We will, however, accept a click on any of the letters as a valid response,
but not necessarily as the correct response.
Therefore, we also define a click response associated with the set of all letters.

![The details of the click_AnyLetter click response, with the Letters set chosen as its target.](images/tutorial-12/click-any-letter-response.png)

## The trial pattern

We add a trial pattern with a **Use count within block** of 32,
and we define these click responses
as the **Accepted responses** and the **Correct responses**.

![The details of the click-target-letter-trials trial pattern, with click_AnyLetter ticked in the list of accepted responses.](images/tutorial-12/accepted-responses.png)

![The same trial pattern, with click-target ticked in the list of correct responses.](images/tutorial-12/correct-responses.png)

## A circle behind every letter

!!! info "What is a backdrop modifier?"

    A backdrop modifier is actually a visual stimulus
    which will be shown under the visual stimulus
    (or selection set pick) it is applied to.

We want a white circle behind every letter.
For that, we add a frame stimulus, turn it into an ellipse,
and give it equal sides.

![The details of the backdrop-circle frame stimulus, with Ellipse chosen as its shape, and its fill, border and size settings.](images/tutorial-12/backdrop-circle.png)

Then we add a backdrop modifier and choose this frame as its stimulus.

![The Modifiers column with back-circle under Backdrops, and its details with the backdrop-circle frame chosen as its stimulus.](images/tutorial-12/back-circle-backdrop.png)

When we build our step pattern, we apply this backdrop to all the letter sets.

![The letter-circle-step step pattern with the target set on the target-loc card and the three letter sets on the LetterCircle card, each with the back-circle backdrop, and the Modifiers picker beside it.](images/tutorial-12/letter-circle-step.png)

When we preview a session,
we see the letters around the circle, each on its own white circle.
In this step, the target letter A landed on the lower right of the circle.

![Twelve letters on white circles around a ring on a gray background, with the letter A at the lower right.](images/tutorial-12/letter-circle-preview.png)

!!! info "One small issue"
    We defined click-target as the correct response,
    but we did not include it as an accepted response.
    That was because we were sure click_AnyLetter
    would also accept a click on the target letter.
    If we leave it like this, we will see validation warnings like this one:

    ![The Validation panel with one warning saying that the response click-target is correct but not accepted.](images/tutorial-12/correct-not-accepted-warning.png)

    Well, in the end, we added click-target as an accepted response too,
    and we got rid of that pesky warning.
