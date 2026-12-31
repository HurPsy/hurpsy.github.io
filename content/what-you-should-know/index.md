---
title: "What you should know"
band_icon: HurPsy
subject: apps
weight: 5
---

> [!INFO] Older examples
> The examples on this site may differ from the apps you use now, and from each other, especially for the newer features.
> Many of them were made before the current versions of the apps.
> They will be updated as often as possible.

This page collects the details behind what the apps do,
so that you can decide what they mean for your experiment.

## Timing and reaction times

The run app shows your steps by counting the refreshes of the screen.

- It rounds each duration to the nearest whole refresh, and it shows a step for at least one refresh.
  A refresh takes about 17 ms at 60 Hz.
- A refresh can come late, and the step on the screen then stays longer.
  The run app can't prevent this, but it records the late refreshes of each step.
- It reads the keyboard and the mouse at each refresh,
  so a reaction time may be up to one refresh too long.
- The keyboard or mouse adds a delay of its own, and so does the monitor.
  The run app can't see these delays.
- The timing of the run app has never been checked with a light sensor.

A response is taken only from the start of the [response period](../specifying-the-response-period/index.md),
except for a click on a stimulus that your click response names as its target, which can come in any step.
If you have set a [minimum response time](../minimum-response-time/index.md),
the responses in the period that come before it are recorded separately.

## Sizes and calibration

The apps know the true size of a millimeter on your screen only after you [calibrate it](../screen-calibration/index.md).
You do this with a ruler, so the sizes are as good as your measurement.
You need to calibrate the screen of each computer that will run your sessions.

If you run a session on a screen that hasn't been calibrated,
the session app fits the [minimum session screen](../minimum-session-screen/index.md) onto that screen.
Your stimuli then have their true size only if the two screens have the same size.

The session app warns you when a calibrated screen is smaller than the minimum session screen,
but it still lets you run the session.
The stimuli near the edges may then be cut off.

## Validation warnings

The [validation](../validation/index.md) in the design app checks if your items will be placed within the minimum session screen.
However, its checks will be based on rough estimates for [text stimuli](../text-stimuli/index.md).
It may also fail to account for members of [exclusion sets](../exclusion-sets/index.md),
which won't be determined until a session is built.
A [session preview](../session-preview/index.md) helps you check these yourself.

## Package checks

The label of a [session package](../exporting-a-session-package/index.md) helps the session app notice
a file that is missing, changed or added after the package was made.
It is not a protection against someone who changes the files and makes a new label for them.

## Run limits and run history

The session app counts the runs of a session in a log, which it keeps for each user account on each computer.
If you use the same package on two computers, each of them counts its own runs.

Only the runs that count as data use up the limit.
These are the completed runs of participants, and the unfinished ones that you decide to count.
When a session has no runs left, a supervisor can still [allow another one](../overriding-the-run-limit/index.md) by giving a reason, which is recorded.

## Replays

A [replay](../replaying-a-run/index.md) in the output app is not a video of the screen.
The app draws the steps again from the session, and adds the recorded times and responses.
It needs the [session package](../importing-a-session-package/index.md) to show your pictures.
The recorded times have the limits described under [timing and reaction times](#timing-and-reaction-times).

## HTML pages

The apps show [HTML pages](../html-stimuli/index.md) without a web browser.
They understand simple HTML and CSS, but they don't run scripts.
A page looks the same on another computer only if its fonts are installed there too.

## Hidden details in the pictures

Some pictures on this site have gray boxes, which hide parts of file paths and the start and end times of runs.
You will see these details in the apps, with the file paths for your computer and user profile,
and with the start and end times of your runs.

Some of these details also go into the [files you export](../exporting-tables/index.md).
The list of runs in an export has the start time of each run and the name of the computer,
and participant codes contain the date of the run.
You should check your files for such details before you share them.
