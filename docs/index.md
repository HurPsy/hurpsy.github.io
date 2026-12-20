# HurPsy { .home-page }

**HurPsy is a group of C# projects for building and running
computerized psychology experiments.
It has evolved from a class library for building experiments in code
to a trio of desktop apps.**

## :material-pencil-ruler: HurPsyDesign

**HurPsyDesign** is the design app,
which helps a researcher build an experiment pattern without writing code.

- An experiment design starts with the definitions of the stimuli and locators
  that will be used in the experiment pattern.
- There can also be definitions of color, rotation and scaling modifiers,
  which can be applied to visual stimuli.
- Lastly, the responses expected from participants can be defined.

An experiment pattern is a collection of block patterns,
which are, in turn, made up of trial patterns,
and trial patterns consist of step patterns.

- All these patterns describe how many steps, trials and blocks
  there will be in the experiment sessions, and how they will be built.
- A step pattern, for example, pairs visual stimuli with locators,
  which will assign their locations.
  It also specifies how long the visual stimuli will appear together
  in their assigned locations.
- A trial pattern, on the other hand, specifies how many steps
  a session trial will have, which responses it will accept,
  and which responses will be counted correct.

## :material-clipboard-check-outline: HurPsySession

**HurPsySession** is the lab app,
which opens the sessions packaged together by the design app.

- It lets session managers check the integrity of the session packages
  before any of the sessions is run.
- It allows managers to make modifications
  according to the capabilities of the lab computers.
- The app also keeps track of participants and the number of runs
  allowed under the rules set by experiment designers.

## :material-monitor-eye: HurPsyRun

**HurPsyRun** is the app that actually runs the sessions.

- It shows each step full screen for an exact number of screen refreshes,
  and records the participants' responses and the timing of those responses.
- It also keeps records of the exact stimulus combinations and locations
  that it displayed during the run.
- It sends a session's run records back to HurPsySession,
  which then gives the option to format the output
  in the way researchers want to analyze it.

## From an idea to a data file

```mermaid
flowchart LR
    subgraph desk ["At the researcher's desk"]
        A(["<span style='color:#ffffff'><b>HurPsyDesign</b><br/>design the patterns<br/>and build the sessions</span>"])
    end
    subgraph lab ["In the lab"]
        B(["<span style='color:#ffffff'><b>HurPsySession</b><br/>check the packages<br/>and track participants</span>"])
        C(["<span style='color:#ffffff'><b>HurPsyRun</b><br/>show the steps<br/>and record responses</span>"])
    end
    A == "session packages" ==> B
    B == "a session to run" ==> C
    C -. "run records" .-> B
    B == "formatted output" ==> D[("<span style='color:#ffffff'>results<br/>for analysis</span>")]

    classDef design fill:#3f51b5,stroke:#1a237e,stroke-width:2px,color:#ffffff
    classDef session fill:#00897b,stroke:#004d40,stroke-width:2px,color:#ffffff
    classDef run fill:#ef6c00,stroke:#bf360c,stroke-width:2px,color:#ffffff
    classDef data fill:#546e7a,stroke:#263238,stroke-width:2px,color:#ffffff
    class A design
    class B session
    class C run
    class D data
    style desk fill:#3f51b51a,stroke:#3f51b5,stroke-width:1px,stroke-dasharray:6 4
    style lab fill:#00897b1a,stroke:#00897b,stroke-width:1px,stroke-dasharray:6 4
    linkStyle 0 stroke:#3f51b5,stroke-width:3px
    linkStyle 1 stroke:#00897b,stroke-width:3px
    linkStyle 2 stroke:#ef6c00,stroke-width:2px
    linkStyle 3 stroke:#546e7a,stroke-width:3px
```

!!! info "Where HurPsy stands"
    HurPsy is in active development and not released yet.
    It is being tested with sample experiments, and a group of researchers
    and the first beta testers will try it next.
    See [Status and directions](status.md) for what works today
    and what comes next.

## Tutorials

Here are some short, illustrated pages
that will walk you through building an experiment
in the HurPsyDesign interface.

- [Tutorial 1: Overview of the interface](tutorial-1-overview.md),
  a first look at the HurPsyDesign window, its menus, views and settings.
- [Tutorial 2: Stimulus definitions](tutorial-2-stimuli.md),
  the image, shape, text and HTML stimuli an experiment is built from.
- [Tutorial 3: Locator definitions](tutorial-3-locators.md),
  the point, rectangle, arc and grid locators that place the stimuli on the screen.
- [Tutorial 4: File operations](tutorial-4-file-operations.md),
  saving, opening and starting experiment files, and why the app asks us to save first.
- [Tutorial 5: Adding stimuli](tutorial-5-adding-stimuli.md),
  adding image, shape and HTML stimuli from files, and copying values to other stimuli.
- [Tutorial 6: Building the experiment pattern](tutorial-6-experiment-pattern.md),
  adding locators, a block pattern, trial and step patterns, and pairing stimuli with locators.
- [Tutorial 7: Creating sets](tutorial-7-creating-sets.md),
  making stimulus sets, turning one into a selection set with pick rules, giving it an exclusion set, and using sets in step patterns.
- [Tutorial 8: Copying patterns and previewing a session](tutorial-8-copying-patterns.md),
  copying trial and step patterns with a Ctrl+drag and building a first session.
- [Tutorial 9: Key responses](tutorial-9-key-responses.md),
  defining key responses and choosing the accepted and correct responses of trial patterns.
- [Tutorial 10: Questionnaire trials](tutorial-10-questionnaire-trials.md),
  adding questionnaire items, instructions and an end-of-session trial.
- [Tutorial 11: More about sets](tutorial-11-more-about-sets.md),
  picking a target set for each session with a set picker and its opposite set, and building trials with several steps.
- [Tutorial 12: Letters around a circle](tutorial-12-letter-circle.md),
  placing letters on the points of an arc locator, choosing target locations from a set of its points, and defining click responses on stimulus sets.

## :material-forum-outline: Questions and comments

We welcome questions, comments and suggestions about HurPsy and its tutorials.
You can post them on the
[HurPsy discussions page](https://github.com/HurPsy/hurpsy.github.io/discussions),
where other visitors can read the answers too.
Posting there needs a free GitHub account.
