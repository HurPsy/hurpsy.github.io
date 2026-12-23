---
title: "HurPsy"
---

**HurPsy is a group of C# projects for building and running
computerized psychology experiments.
It has evolved from a class library for building experiments in code
to a trio of desktop apps.**

## HurPsyDesign

**HurPsyDesign** is the design app,
which helps a researcher build an experiment pattern without writing code.
Its window has two views: we define the items of the experiment in one,
and build the experiment pattern from them in the other.

### [The Item Definitions view](item-definitions/index.md)

- An experiment design starts with the definitions of the stimuli and locators
  that will be used in the experiment pattern.
- There can also be definitions of color, rotation and scaling modifiers,
  which can be applied to visual stimuli.
- Lastly, the responses expected from participants can be defined.

<!-- Each name below becomes a link when its page is ready. -->

- Stimuli
- Modifiers
- Locators
- Sets
- Responses
- Questionnaire items
{.inline-list}

### [The Experiment Pattern view](experiment-pattern/index.md)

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

<!-- Each name below becomes a link when its page is ready. -->

- Block patterns
- Trial patterns
- Step patterns
{.inline-list}

## HurPsySession

**HurPsySession** is the lab app,
which opens the sessions packaged together by the design app.

- It lets session managers check the integrity of the session packages
  before any of the sessions is run.
- It allows managers to make modifications
  according to the capabilities of the lab computers.
- The app also keeps track of participants and the number of runs
  allowed under the rules set by experiment designers.

## HurPsyRun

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
        A(["<b>HurPsyDesign</b><br/>design the patterns<br/>and build the sessions"])
    end
    subgraph lab ["In the lab"]
        B(["<b>HurPsySession</b><br/>check the packages<br/>and track participants"])
        C(["<b>HurPsyRun</b><br/>show the steps<br/>and record responses"])
    end
    A == "session packages" ==> B
    B == "a session to run" ==> C
    C -. "run records" .-> B
    B == "formatted output" ==> D[("results<br/>for analysis")]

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

> [!INFO] Where HurPsy stands
> HurPsy is in active development and not released yet.
> It is being tested with sample experiments, and a group of researchers
> and the first beta testers will try it next.

## Questions and comments

We welcome questions, comments and suggestions about HurPsy and these pages.
You can post them on the
[HurPsy discussions page](https://github.com/HurPsy/hurpsy.github.io/discussions),
where other visitors can read the answers too.
Posting there needs a free GitHub account.
