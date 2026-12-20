# 10. Questionnaire trials

--8<-- "version-warning.md"

In this tutorial, we will finish our work on "Test-1.hurpsyexp"
in the **HurPsyDesign** interface.
We will add some sample questionnaire trials
and finally add an end-of-session trial
to fix the warning that has been nagging us.

## Questionnaire items

Experimenters will almost always need some background information
from the participants.
Maybe not the private information that would help identify them,
but some basic demographic information or basic descriptions
of their current mood.
The latter items can be checked for correlations
with their performance in the experiment sessions.

Designers of computerized experiments will prefer to get such information
right in the sessions, on the computers, rather than
on written forms which have to be matched to session records.
They can do that by adding certain familiar interactive controls
that most applications on most operating systems use.

### Adding a text box

Let's add a text box item to demonstrate this.
To do that, we click on the first option in the drop-down menu
of the "Add questionnaire items" button.

![The Item Definitions column with Questionnaire items selected, and the drop-down of the add button open with Text box, Check box, List box and Button.](images/tutorial-10/adding-textbox.png)

Then we turn it into a text box where the participant can type a name.

![The enter-name text box in the Questionnaire items list, with its label, placeholder, answer rules and font settings in its details.](images/tutorial-10/modifying-textbox.png)

*Privacy proponents should note that
we are asking for just "a name",
not necessarily the participant's name.*

!!! info "Answers the participant can't skip"

    When **Answer required** is ticked,
    the participant can't go on until the item is answered.
    The box under it holds our own message
    for a missing or wrong answer,
    and the app shows a general message
    that names the item if we leave it empty.
    A text box can also set minimum and maximum
    limits on the characters it allows,
    if the relevant properties are not left as zero.
    And, yes, **Numbers only** will require the answer
    to be a numerical value.

We can preview how this text box will look in full screen mode,
by clicking the eye-shaped preview button:

![The preview of the enter-name text box, with its label above the box and the placeholder in it.](images/tutorial-10/previewing-textbox.png)

*We set the font size in millimeters on the editing panel of the text box.
Since our screen was calibrated, the label characters
will be displayed at that height.*

### Adding a check box

Let's also add a check box for the participant to tick
to indicate he/she/it/they is/are a student.

![The check-student check box in the Questionnaire items list, with its label, answer rule, font and color settings in its details.](images/tutorial-10/added-checkbox.png)
*Yes, we can specify a background color
for a questionnaire item like this one.*

!!! info "When a check box 'Must be checked'"

    For a check box, no check mark is a valid answer,
    so this questionnaire item doesn't have
    an "Answer required" check box.
    Instead, it has a "Must be checked" check box,
    to indicate a participant must check that box
    to proceed into the session,
    presumably to indicate consent
    or to verify they meet the preconditions.

## Adding a list box

Since this experiment is about colored circles,
we can add a list box for the participants
to indicate a color preference:

![The color-choice list box in the Questionnaire items list, with its label, its six color options and its answer rules in its details.](images/tutorial-10/adding-listbox.png)

A list box also has **Answer required** and a box for our own message,
and it lets the participant pick more than one choice
when **Several picks allowed** is ticked.

It turns out that its default height was too short
to display all the choices:

![The preview of the color-choice list box, showing only four of its options and a scroll bar.](images/tutorial-10/previewing-listbox.png)

We then go back to the editing pane and click the **Fit** button
next to the width and height.
It writes the size that the choices are estimated to need,
so all of them are displayed without a scroll bar.
A size typed by hand never changes unless we click this button.

## Adding questionnaire trials

We now add questionnaire trials, special fixed trial patterns
with single steps that display these questionnaire items.
Just before doing that, we added a point locator
**questionnaire-locator** positioned at (0, 40)
and paired the questionnaire items with that locator
in every one of these trial patterns.

Since we thought of these questionnaire trials
after we had already added the actual session trials,
we had to move them from the end to the beginning
by dragging their icons:

![Block-1 with the questionnaire trials enter-name, check-student and color-choice above the other trial patterns, and the color-choice step pairing its list box and button with their locators.](images/tutorial-10/adding-questionnaire-trials.png)

A questionnaire trial's step needs to stay up
on the screen until the participant, hopefully, enters some information.
For that reason, its duration is set to 0,
which means that it will wait forever
until the participant responds in some way.
Therefore, all questionnaire trials are given
automatically generated buttons which the participants
can click to proceed.

This is how a questionnaire trial appears
with its automatically generated button:

![The color-choice questionnaire trial with its six color options and an OK button at the bottom.](images/tutorial-10/choose-color-trial.png)

HurPsyDesign does not let us delete an automatically generated button,
but we can at least change some of its properties:

![The Buttons group of the Questionnaire items list, with the label of Button3 being changed in its details.](images/tutorial-10/modifying-questionnaire-buttons.png)

## Adding instructions

Giving instructions to a participant is even more important than
getting some information from the participant.
In [Adding stimuli](tutorial-5-adding-stimuli.md), we already added
some prepared HTML pages with instructions as their contents.

*A text stimulus can also display short instructions,
but an HTML page serves better, because it can display
the instructions with some proper formatting.*

We can set properties like font size and dimensions
and preview them on full screen:

![The preview of the first instructions page, which explains that the participant should press 1, 2 or 3 depending on how many times the target circle appears.](images/tutorial-10/first-instructions.png)

The next step is adding questionnaire trials
which will display those instructions,
probably at the beginning, maybe right after
the other questionnaire trials that ask for information.

For example, this is the questionnaire trial
that displays instruct3.html, which tells the participant
to press the 2 key when a step has two copies of the target stimulus:

![The instruct3 questionnaire trial: an instructions page above a lineup of a purple, a red and a purple circle, and an OK button at the bottom.](images/tutorial-10/previewing-instruct3.png)

## Adding a pattern for an end-of-session trial

We have seen the warning about the absence of an
end-of-session trial pattern.
It was not going to prevent us from building and running sessions
from this experiment pattern, but it is good practice
for researchers to tell participants when a block
or the session ends, and maybe let them rest between the blocks.

We could take care of that by adding a questionnaire trial
that displays some instructions from an HTML page.
However, a regular trial pattern (a fixed one)
which displays a text message is good enough.

We add a trial pattern named **end-of-session** at the end of the block
and tick **Fixed**,
so that it stays at the end when the block's trials are shuffled.
Its only accepted and correct response is **AnyKey**,
and **Ends on response** lets the participant end the trial
by pressing any key on the keyboard.
Its single step pattern pairs **questionnaire-locator**
with the **end-of-session** text stimulus,
which we first saw in [Stimulus definitions](tutorial-2-stimuli.md).
We just need to set the step's **Duration (ms)** to 0
to make the step wait for the participant's response.

![The end-of-session trial pattern at the end of Block-1, with its trial details, its single step pattern and the step's card pairing questionnaire-locator with the end-of-session text stimulus.](images/tutorial-10/end-of-session-trial.png)

When we preview the step,
we see only the message on the screen,
and it stays there until a key is pressed:

![The end-of-session message on a gray background, asking the participant to call the session supervisor and then leave after pressing any key.](images/tutorial-10/end-of-session-preview.png)

!!! info "What the check looks for"
    The app does not look at the name of the last trial or at what it shows.
    It only checks that the last trial pattern of the block stays at the end,
    because it is fixed or the block doesn't shuffle its trials,
    and that one of its steps has no time limit,
    so that it waits for the participant.

*We did that, and we didn't see the warning anymore
the next time we opened the same file.*
