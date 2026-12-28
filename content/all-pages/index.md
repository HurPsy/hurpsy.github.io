---
title: "All pages"
description: "This page links to every page of the HurPsy site, arranged by subject."
layout: all-pages
paper: "#f6efd9"
# These are the subjects of the list, in their order. A page joins a subject with the "subject" line
# in its own settings, and its "weight" line decides its place there.
# A subject with a "main" page takes its heading from that page and links to it.
# The "icon" of a subject is a file in assets/icons, and it stands in the colored band of every page of the subject.
# A subject with "show_apps" mixes the pages of several apps, so the general name of its app follows each title.
# The pages of a subject without an icon show the icon of their app.
subjects:
  - id: apps
    title: "The apps"
  - id: basics
    title: "Design app basics"
  - id: stimuli
    icon: Stimulus
    main: stimuli
  - id: locators
    icon: Locator
    main: locators
  - id: modifiers
    icon: StimulusModifiers
    title: "Modifiers"
  - id: sets
    icon: StimulusSet
    main: sets
  - id: selection-sets
    icon: SelectionSet
    main: selection-sets
  - id: exclusion-sets
    icon: ExclusionSet
    main: exclusion-sets
  - id: responses
    icon: Response
    main: responses
  - id: questionnaire-items
    icon: QuestionnaireItems
    main: questionnaire-items
  - id: patterns
    icon: BlockPattern
    title: "Block and trial patterns"
  - id: step-patterns
    icon: StepPattern
    title: "Step patterns"
  - id: durations
    main: duration-definitions
  - id: experiment-details
    icon: Settings
    main: experiment-details
  - id: sessions
    icon: Session
    title: "Sessions"
    show_apps: true
  - id: output
    icon: Table
    title: "Runs in the output app"
---

You can find every page of this site here, arranged by subject.
You click a subject to see its pages.
