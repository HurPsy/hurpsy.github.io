---
title: "HurPsyRun"
description: "This is the run app, which runs your sessions and records the responses of your participants."
layout: app
point_icons: ["StepPattern", "Response"]
color: "#b84a00"
paper: "#f1dbcc"
link_color: "#963c00"
icon: Preview
weight: 3
subject: apps
---

## You time your steps by the refreshes of the screen

- Your participants see each step full screen, for a planned number of screen refreshes,
  and the run records tell you if any came late.
- They see the stimuli at their true size, if the screen has been calibrated.
- They start each part of the session themselves, by pressing the space bar.
- They respond with the keys and the mouse clicks that you accepted in your design.
- They fill in your questionnaires between the trials.
- You can stop a run with a combination of keys that is hard to press by accident.

## You get the records of each run

- You get your participants' responses and reaction times,
  which are read at screen refreshes, so they may be up to one refresh too long (about 17 ms at 60 Hz).
  The keyboard or mouse adds a delay of its own, which the app can't see.
- You can look up which stimuli each trial showed, and the places planned for them.
- You learn which responses were correct.
- You see where the mouse clicks landed during a trial, even if they missed the stimuli.
- You can compare the planned number of refreshes of each step with the number it got.
- You keep the records of the completed trials, even if a run is stopped early.
- You find the run records in HurPsySession,
  because HurPsyRun sends them back there.
- [What you should know about timing and reaction times](../what-you-should-know/index.md#timing-and-reaction-times)
