---
title: Low-Cost Groundwater Detection
permalink: /projects/groundwater-hack
name: Groundwater Hack
description: Underwater groundwater device that allows you to determine
  where there is groundwater using everyday equipment.
  Useful for digging for wells in your backyard.
  Project from Science Hack Day 2014
createdDate: "2014-10-05T00:00:00.000Z"
status: inactive
pubDate: "2014-10-05T00:00:00.000Z"
project_link: https://github.com/groundwaterhack/groundwaterhack.github.io
coverImage: ../../images/groundwater-goal.webp
imageAlt: Groundwater prototype
# url: /projects/ng-pacman
stack: ["Arduino"]
---

## Project Details

For Science Hack Day 2014, our team created a low-cost groundwater detection is necessary to measure groundwater usage on a wide scale.

The following is from the presentation given at Science Hack Day.

## Things that you need

- wires
- electrodes
- power source
- voltmeter

## To Measure Resistivity

### Math!

![Groundwater spacing](../../images/groundwater-spaced.webp)

Space electrodes evenly

![Groundwater outer distance](../../images/groundwater-outer.webp)

Inject current in OUTER pair

![Groundwater inner distance](../../images/groundwater-inner.webp)

Measure voltage across INNER pair

![Groundwater depth](../../images/groundwater-depth.webp)

Depth:

```latex
z = a / 2
```

![Groundwater resistivity](../../images/groundwater-resistivity.webp)

Resistivity:

```latex
ρ = 2 π a V/I
```

ρ low = WATER!  
ρ high = DRY!

![Groundwater distance to depth](../../images/groundwater-distance.webp)

As distance `a` increases, the depth of signal increases

## Recap

![Groundwater prototype](../../images/groundwater-goal.webp)

- Low-cost groundwater detection is necessary to measure groundwater usage on a wide scale!
- The Arduino was chosen to use for data logging purposes

## Collaborators

- Mika McKinnon
- Alice Pevyhouse
- Anita Hart
- Jeremy Wong
- with extra help from Christoph, Matthew, Brian, Chris and others
