# 4. File operations

--8<-- "version-warning.md"

When we start building an experiment pattern from scratch,
we should probably give it a meaningful name and description:

![The name and description boxes at the top of the HurPsy Design Window, filled in for a new experiment.](images/tutorial-4/experiment-name-description.png)

Then we can save it to continue working on it later:

![The File menu opened, with Save highlighted.](images/tutorial-4/file-menu.png)

If we don't save the file first, the app will ask us to save it
when we try to add stimuli that are loaded from files:

![A message asking us to save the experiment first, because its folder becomes the working folder for the stimulus files.](images/tutorial-4/save-first-prompt.png)

!!! info "Why save first?"
    Image, shape and HTML stimuli (for now) are visual stimulus objects that are loaded from files.
    For the ease of using local file paths,
    the app needs to copy those stimulus files into the same folder as the experiment file,
    so that they can later be packaged together.
    That is why the app asks us to save the file.

However the save starts, the app brings up the file save dialog
and offers to save the file under the name we gave the experiment:

![The file save dialog, which suggests the experiment's name as the file name.](images/tutorial-4/save-dialog.png)

Later, we can open the same file with the **Open** option of the **File** menu
and continue working on it:

![The file open dialog, with the saved experiment file selected.](images/tutorial-4/open-dialog.png)

The **Save As** option of the **File** menu lets us copy the file under a different name,
so that we can design the copy differently.
The **New** option removes everything
and lets us start from scratch with a blank experiment pattern.

And yes, the app will warn us about unsaved changes
if we try to quit, start from scratch or open another file:

![A message saying that the experiment has unsaved changes and asking whether to save them first, with Save, Don't Save and Cancel buttons.](images/tutorial-4/unsaved-changes-prompt.png)
