# 1. Overview of the interface

--8<-- "version-warning.md"

Let's start our tour of the **HurPsyDesign** window.
This is how the window looks when it isn't maximized.
The Colored Circles test experiment is open in it.

![The HurPsyDesign window with the Colored Circles experiment open. It shows the name and description boxes at the top, the File and Session menus, the Item Definitions and Experiment Pattern buttons, the toolbar buttons on the right, and the list of item definitions.](images/tutorial-1/design-window.png)

## The name and description boxes

We edit the experiment's name and description
in the two text boxes at the top of the window.
Like many of the text boxes that hold names and labels,
they become editable when we double-click them.
They turn back to read-only when we click somewhere else.

## The menus

The **File** menu has the file operations
for the experiment pattern we're editing in this window.

The **Session** menu is where we check the experiment pattern,
build sessions from it and export them.

## The two views

The **Item Definitions** button shows the definitions used in the design,
such as stimuli, locators and responses.

The **Experiment Pattern** button shows the structure of the experiment design.

The app interface has a sliding columns layout.
When a type of item definitions is selected in the first column on the left,
the list of those definitions appears in the second column.
The details of the item selected in that list will be visible
(and, if possible, editable) in the third column.

![The Item Definitions view in its three columns: Stimuli selected in the first column, the image stimuli of Colored Circles listed in the second, and the details of the blue circle in the third.](images/tutorial-1/sliding-columns.png)

## The toolbar buttons

The first two buttons on the right undo and redo our changes.
The next button builds sessions from the experiment pattern as it is right now,
so we can preview them.

![The four toolbar buttons: undo and redo arrows, a monitor with an arrow for building sessions, and a gear for the settings.](images/tutorial-1/toolbar-buttons.png)

The last button opens a set of tabbed panels
where we can change some settings
which will be preserved between design sessions.

## Settings panels

The following panel lets a user modify certain settings
which apply to the visual layout and behavior
of the app interface.

![The Settings panel open on its Display tab, with font size, button size, the Edit item details in a popup option, and the theme and language lists. The language list is open and shows English and Türkçe.](images/tutorial-1/display-settings-panel.png)

This one lets the user specify some default values
for the properties of some new experiment objects.

![The Settings panel open on its Library tab, with the controls for default values for certain experiment objects.](images/tutorial-1/library-settings-panel.png)

!!! info "Possible additions"
    The settings panels may grow in three ways:

    - Other controls may be added in the future to manage more settings.
    - The list of themes will grow when a theme customization editor
      becomes available.
    - The list of interface languages will also grow
      as more translations become available.
