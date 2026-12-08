# 5. Adding stimuli

--8<-- "version-warning.md"

The **Add stimuli** button has a drop-down menu
with options that allow us to add multiple types of stimuli.

![The Stimuli column with the drop-down menu of the Add stimuli button opened, listing the image, shape, text, frame and HTML stimulus options.](images/tutorial-5/add-stimuli-menu.png)

Here is how we add image stimuli from some PNG images of colored circles:

![The file dialog for image files, with six colored circle images selected.](images/tutorial-5/image-files-dialog.png)

Wherever we pick those image files from,
the designer app will copy them to the same folder as the experiment pattern.

We can also add shape stimuli,
but only from .axaml files known to Avalonia-based apps, for now:

![The file dialog for Avalonia shape files, with eight T and L shape files selected.](images/tutorial-5/shape-files-dialog.png)

We can also add HTML files, which we may use to provide on-screen instructions.
They are also added as visual stimuli:

![The file dialog for HTML files, with five instruction pages selected.](images/tutorial-5/html-files-dialog.png)

The stimuli that we add may come with default values assigned to certain properties,
like the initial dimensions of image stimuli.
We can manually assign new values to those properties and use the copy-to-others button

![The yellow circle selected among the six image stimuli, with the tooltip of the copy-to-others button in its details column.](images/tutorial-5/copy-to-others-button.png)

to apply the same values to other stimuli of the same type:

![The Copy to others panel above the image stimuli list, with both size values ticked, the other five circles ticked, and the tooltip of the Done button.](images/tutorial-5/copy-to-others-done.png)
