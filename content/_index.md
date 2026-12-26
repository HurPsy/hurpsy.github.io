---
title: "HurPsy"
description: "Design and run psychology experiments without writing code."
cards_title: "Four apps, one experiment"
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
    subgraph after ["After the runs"]
        E(["<b>HurPsyOutput</b><br/>collect the run outputs<br/>and build the tables"])
    end
    A == "session packages" ==> B
    B == "a session to run" ==> C
    C -. "run records" .-> B
    B ==> E
    E == "tables and summaries" ==> D[("results<br/>for analysis")]

    classDef design fill:#3f51b5,stroke:#1a237e,stroke-width:2px,color:#ffffff
    classDef session fill:#00897b,stroke:#004d40,stroke-width:2px,color:#ffffff
    classDef run fill:#ef6c00,stroke:#bf360c,stroke-width:2px,color:#ffffff
    classDef output fill:#546e7a,stroke:#263238,stroke-width:2px,color:#ffffff
    classDef data fill:#eceff1,stroke:#37474f,stroke-width:2px,color:#102027
    class A design
    class B session
    class C run
    class E output
    class D data
    style desk fill:#3f51b51a,stroke:#3f51b5,stroke-width:1px,stroke-dasharray:6 4
    style lab fill:#00897b1a,stroke:#00897b,stroke-width:1px,stroke-dasharray:6 4
    style after fill:#546e7a1a,stroke:#546e7a,stroke-width:1px,stroke-dasharray:6 4
    linkStyle 0 stroke:#3f51b5,stroke-width:3px
    linkStyle 1 stroke:#00897b,stroke-width:3px
    linkStyle 2 stroke:#ef6c00,stroke-width:2px
    linkStyle 3 stroke:#00897b,stroke-width:3px
    linkStyle 4 stroke:#546e7a,stroke-width:3px
```

HurPsy apps can also help researchers in other fields
who want to record how people judge or choose between things shown to them briefly,
such as words, pictures or offers.
Questionnaires can be part of the same session.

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
