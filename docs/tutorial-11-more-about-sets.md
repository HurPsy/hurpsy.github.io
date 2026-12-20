# 11. More about sets

--8<-- "version-warning.md"

In our introduction to [creating sets](tutorial-7-creating-sets.md),
we defined a stimulus set of colored circle images
and turned it into a selection set to choose a target from.

Now, we will create four stimulus sets to choose targets from,
and define a **set picker**, which will decide
which set will give out the actual targets for the whole session.

We will also show how to build an experiment pattern
with multiple steps in each session trial.

## L-T Shapes stimuli

These are the shape stimuli which we imported from *.axaml files
and added to our designer-built experiment:

![The Stimuli column of the Test-2 experiment with the eight L and T shape stimuli, and the details of T_lying_right.](images/tutorial-11/lt-shape-stimuli.png)
*Thanks to our aspect-ratio lock, we are able to change any particular
dimension of a stimulus without distorting its appearance.*

Like we did with all the colored circles,
we started by creating a set of all these shapes:

![The shapes set in the Stimulus Sets column, and its details with the eight L and T shape stimuli.](images/tutorial-11/shapes-collection.png)

## Create sets with filters

The name patterns we used in the shape files will help us
create alternative target sets with the same forms of
L and T shapes. Here is how we created a set by
applying the filter '_inv' to select the inverted forms.

![The New subset pane of the shapes set, with a name and a filter typed in, the two inverted shapes listed, and the tooltip of the Apply filter button.](images/tutorial-11/apply-filter-create-set.png)
*Well, yes, we also clicked on 'Make new subset' to make the subset.*

We created three more sets containing the other forms of the shapes
by applying the filters "*left", "*_right", and "_up".
Then we turned all into selection sets which will give one member
of the pair for every trial, in the order they appear.

![The Stimulus Sets column with the four LT selection sets under shapes, and the details of LT_upright with its two members and its pick rules.](images/tutorial-11/lt-selection-sets.png)
*Yes, pick-in-order means L and T shapes will alternate
from one trial to the next, but the shuffling of trials
will break that order when a session is run.*


## Set picker

One of these four sets will be the selection set to pick the targets from in any session.
However, different sessions should have different target selection sets.
In other words, we want to build a selection set of selection sets.

We do this by clicking the set-picker operation button **[]/[]**
and selecting the candidate sets to pick targets from.

![The blue New set picker banner above the Stimulus Sets list, with three of the four LT sets marked.](images/tutorial-11/new-set-picker.png)

Then we give it a new name and finalize the process:

![The new set picker being renamed target under Set pickers, and its details with its pick rules and the four sets it picks from.](images/tutorial-11/target-set-picker.png)

We named it "target"
because this set picker will act as the set to pick the target from.
It will not directly pick the target, however;
it will pick the set which will pick the target.\
*Yes, we had to lie down until our head stopped hurting.*

Then we created the **opposite set** of this set picker,
to be able to pick from the subsets
which did not get to pick the targets,
*and that made our head hurt even more*.

![The non-target opposite set under the target set picker, its details with its pick order, and the tooltip of the button that adds an opposite set.](images/tutorial-11/non-target-opposite-set.png)

## Trial patterns with multiple steps

Each session step of this experiment will display twelve shapes.
One session trial will have 4, 6 or 8 steps.

Some trials will not have any target appearing in any of their steps.
Here is how we defined the 4-step trials which will not have targets:

![Block-1 with the 4-step-trials-notarget trial pattern, its four no-target-step step patterns, and the step pattern's card pairing non-target with the rectangle locator.](images/tutorial-11/four-step-notarget-trials.png)

*Yes, we took advantage of cloning step patterns with CTRL+drag-drop.*

Some trials will have one target appearing in one of their steps, but no more.
Here is how we created a clone of the 4-step trial pattern
with one target in one of its steps:

![The 4-step-trials-withtarget trial pattern with the no-target-step and one-target-step step patterns, and the card of one-target-step pairing non-target and target with the rectangle locator.](images/tutorial-11/four-step-withtarget-trials.png)

*Yes, the order of the session steps will be shuffled,
meaning that the step with one target will not always be the last step.*

Then we cloned these trial patterns and made the necessary modifications
to create the patterns for 6-step and 8-step trials:

![Block-1 with the six trial patterns for 4, 6 and 8 steps, and the step patterns of 8-step-trials-withtarget.](images/tutorial-11/six-and-eight-step-trials.png)

## Instructions

Sessions of this experiment will start by telling the participant
which forms of the L and T shapes will be the targets:

![The instruction page about the target form of the letter L, with the L shape shown under the page.](images/tutorial-11/instructions-L.png)

![The instruction page about the target form of the letter T, with the T shape shown under the page.](images/tutorial-11/instructions-T.png)

*Yes, in our case, the shapes lying left happened to be the targets,
but in another preview, we could see the other forms picked as targets.*

### Question step

Now, since session trials would have more than one step,
there had to be a step during which the participant could respond.
For that, we created a separate HTML stimulus
to prompt the participant to press the key to indicate a response:

![The question page, which asks whether a target shape was seen in the steps, with the left SHIFT key labeled Seen and the right SHIFT key labeled Not seen.](images/tutorial-11/question-html.png)

Then we added a question step fixed at the end of all trial patterns:

![The step patterns of a 4-step trial pattern with Question_Step at the end, and its details with Fixed ticked and the question page on its card.](images/tutorial-11/question-step.png)

## Key responses

We defined the LEFT SHIFT and RIGHT SHIFT keys as possible responses.

![The Key responses list with AnyKey, Seen and NotSeen, and the details of NotSeen.](images/tutorial-11/seen-notseen-responses.png)

*Yes, the key response names reflect their meaning,
rather than the actual keys they correspond to.*

We then associated them with the trial patterns,
the correct one being indicated by the pattern names:

![The details of the notarget_trials_6_steps trial pattern, with two accepted key responses and the tooltip of its correct response, NotSeen.](images/tutorial-11/correct-response.png)
