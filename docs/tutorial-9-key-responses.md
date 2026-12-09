# 9. Key responses

--8<-- "version-warning.md"

In this tutorial, we continue our work on "Test-1.hurpsyexp"
in the **HurPsyDesign** interface.
We will define the key responses the participants can give
and specify which ones will be accepted
and deemed correct in session trials.

*Yes, we are still ignoring the persisting validation problems.*

## Participant's responses

When a psychology experiment is running on a computer,
the participant is often expected to respond in some way
to what is put up on the screen.

If the participants' reactions are not being recorded passively,
such as by eye-tracking devices, simple tests rely on
click and key responses.

Here, in this mock experiment, we will ask the participants
to respond by pressing a key that tells the number of copies
of the target image.

We already noted that there will be 1, 2, or at most 3 copies
of the target image on any step.
Therefore, a participant can press the keys of the digits 1, 2 and 3,
either on the digits row or on the numeric keypad.

## Key response definitions

We click the **Responses** list in the **Item Definitions** column.

We see the predefined **AnyKey** key response definition there.
If it is accepted as an answer, it lets the participant
end a trial by pressing any key on the keyboard.

!!! info "Screenshot to be retaken"

    This screenshot still shows the old icons of the set lists in the **Item Definitions** column.

![The Item Definitions column with Responses selected, the Responses list with AnyKey, and the tooltip of the button that adds a key response.](images/tutorial-9/adding-key-response.png)

We can add the key responses we want by pressing the small + button
right next to the **Key responses** title.

We click it three times and add
three key responses with temporary names:

![The Responses list with AnyKey and three new key responses marked no key, and the details of the first new one.](images/tutorial-9/three-key-responses.png)

Understandably, our app warns us that none of them
corresponds to any physical key on the keyboard.

It will also be a good idea to give them names we can remember.
Right after we set the name of a key response,
we click the box in its details panel
and press the physical key it corresponds to:

![The Responses list with digit1 and digit2 tied to their keys, digit3 still without a key, and the tooltip of the key box in its details.](images/tutorial-9/specifying-names-keys.png)

!!! info "Keys and key codes"

    HurPsy apps rely on automatically incrementing key codes
    starting from 1 to identify key responses.
    *AnyKey has key code 0*.
    This provides an extra layer of security against
    incompatible operating systems and different keyboard layouts.
    If HurPsyDesign simply used the physical key code
    assigned by the operating system it runs on,
    maybe that code would not work
    on a lab computer with a different setup.
    Besides, key responses are supposed to be convenient
    to press, and not every keyboard layout
    assigns the same positions to specific keys.
    As the tooltip in the picture above says,
    session managers will be able to replace
    physical key assignments on lab computers.
    The sessions will run the same, since they use
    their own key codes instead of the codes of the keyboards.

We also add three more response definitions
for the 1, 2 and 3 keys of the numeric keypad:

![The Responses list with AnyKey, digit1 to digit3 and num1 to num3, each with its key, and the details of num3.](images/tutorial-9/all-key-responses.png)

## Specifying accepted and correct responses in trial patterns

The final step is specifying which of these keys session trials
will accept, and which they will record as a correct response.

We click a trial pattern and look into its details panel.
There, we tick the boxes of all key responses
that will be accepted by a session trial built from
this trial pattern:

![The details of the single-target-left trial pattern with the Accepted responses list open, where all keys except AnyKey are ticked.](images/tutorial-9/accepted-key-responses.png)

*We decided not to let a participant respond
by pressing any key; only the keys with the digits 1, 2 and 3 are allowed.*

We can take a shortcut and press the copy to others button
on the title bar to copy the list of accepted responses
to all other trial patterns.

![The Copy to others banner with the accepted responses ticked, and the other six trial patterns of Block-1 ticked as having taken the values.](images/tutorial-9/copying-accepted-responses.png)

However, we have to specify the correct responses
of each trial pattern ourselves.
We pick two of them: the digit key and the numeric keypad key
of the number of targets the pattern shows.

![The details of the triple-target-left-center-right trial pattern with the Correct responses list open, where digit3 and num3 are ticked.](images/tutorial-9/specifying-correct-responses.png)

*Here the meaningful names we chose helped us a great deal.*
