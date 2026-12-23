---
title: "HurPsy"
description: "Design and run psychology experiments without writing code."
cards_title: "Three apps, one experiment"
---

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
