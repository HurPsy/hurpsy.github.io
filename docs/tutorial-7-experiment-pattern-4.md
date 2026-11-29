# Tutorial 7: Building the experiment pattern - Part 4

--8<-- "version-warning.md"

In this tutorial, we will finish our work on "Test-1.hurpsyexp"
in the **HurPsyDesign** interface.
We will add some sample questionnaire trials
that will get some info from participants
and finally add an end-of-session trial
to fix the warnings that have been nagging us.

## Questionnaire items

Experimenters will almost always need some background info
from the participants. 
Maybe not the private info that will help identify them,
but some basic demographic info or basic descriptions
of their current mood.
The latter items can be checked for correlations 
with their performance on the experiment sessions.

Designers of computerized experiment will prefer to get such info
right in the sessions, on the computers, rather than
on written forms which has to be matched to session records.
They can do that by adding certain familiar interactive controls
often used in visual applications of most operating systems.

### Adding a textbox

Let's add a textbox item to demonstrate this:

![](images/tutorial-7/adding-textbox.png)

and turn into a textbox where the participant can type a name.

![](images/tutorial-7/modifying-textbox.png)

*We are asking just "a name" not necessarily the participant's name*.

We can preview how this textbow will look on the full screen mode,
by clicking on the eye-shaped preview button:

![](images/tutorial-7/previewing-textbox.png)

*We set the font size in millimeters on the editing panel of the textbox.
Since our screen was calibrated, label characters
will be displayed at that height.*

## Adding a checkbox and a listbox

Let's also add a checkbox for the participant to check to indicate
he/she/it/they is/are a student.
This is how that one looks when previewed:

![](images/tutorial-7/previewing-checkbox.png)

*We set its background color as white to demonstrate
the use of colors on questionnaire items.*

Since this experiment is abut colored circles,
we can add a listbox for the participants
to indicate a color preference:

![](images/tutorial-7/adding-listbox.png)

It turns out its  default height was too short
to display all the choices:

![](images/tutorial-7/previewing-listbox.png)

We then go back to the editing pane and set the height to 120 mm
to make all choices fit and displayed without a scrolling bar.
*However, we also made a note the app could modify the height
to make the choices fit instead of a user changing the height.*

## Adding questionnaire trials

We now add questionnaire trials, special fixed trial patterns
with single steps displaying these questionnaire items.
Just before doing that, we added a point locator
**questionnaire-locator** positioned at (0, 40)
and paired the questionnaire items with that locator
in every one of these trial patterns.


Since we thought of these questionnaire trial
after we already added the actual session trials,
we had to move them from the end to the beginning
by dragging their icon images:

![](images/tutorial-7/adding-questionnaire-trials.png)

A questionnaire trial's step will need to stay up
on the screen, until the user -hopefully- enters some info.
For that reason, its duration is set to 0,
meaning that, it will wait forever 
until the participant responds in some way.
Therefore, all questionnaire trials are assigned
automatically generated buttons which the participants
can click on to proceed.

This is how a questionnaire trial appears
with its auto-generated button:

![](images/tutorial-7/choose-color-trial.png)

HurpsyDesign does not let us to delete an auto-generated button,
but we can at least modify some of its properties:

![](images/tutorial-7/modifying-questionnaire-buttons.png)

## Adding instructions stimuli

Giving instructions to a participant is even more important than
getting some info from the participant.
With HurPsyDesign, an experiment designer can import some HTML pages
as visual stimuli with instructions as their contents.

*A Text Stimulus can also help display short instructions,
but an HTMl page serves better because it can display
the instructions with some proper formatting*.

We go into the "Stimuli" list and add some prepared HTML pages 
by choosing the "Html Stimulus" item from the dropdown menu
of the button which adds stimuli.

On the file picker dialog that we see, we can locate
files with .html extension and pick the ones 
with the instructions we want.

![](images/tutorial-7/adding-html-stimuli.png)

We can set properties like font size and dimensions
and preview them on full screen:

![](images/tutorial-7/first-instructions.png)

The next step is to add questionnaire trials
which will display those instructions,
probably at the beginning, maybe right after
the other questionnaire trials asdking for info.

For example, this is the questionnaire trial
displaying instuct3.html which tells the participant
to press key 2 when a step has two copies of the target stimulus:

![](images/tutorial-7/previewing-instruct3.png)

## Adding a patterm for an end-of-session trial

We have shown the warnings about the absence of any end-of-block
or end-of-session trial patterns.
They were not going to prevent us from creating and running sessions
based on this experiment pattern, but it is a good practice
for researchers to inform participants when a block
or the session ends, and maybe let them rest between the blocks.

We could take care of that by adding a questionnaire trial
displaying some instructions from an HTML page.
However, a session (but fixed) trial pattern displays
a text message is good enough.
We just need to set the step duration to 0
to make the trial pattern wait for participant's response,
which may be pressing any key on the keyboard.

*We did that and we didn't see any more warnings
the next time we opened the same file*.