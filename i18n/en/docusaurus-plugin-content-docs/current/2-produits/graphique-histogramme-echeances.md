---
id: graphique-histogramme-echeances
slug: /graphique-histogramme-echeances
title: "2.5.16 Due Date Histogram"
sidebar_label: "2.5.16 Due Date Histogram"
sidebar_position: 5.16
guide_version: "8.1"
---

## What this chart is for {#a-quoi-sert-ce-graphique}

The Due Date Histogram shows how the gaps between the promised date and the end date are spread: how many issues are 5 days early, how many are on time, how many are 3 or 22 days late. It answers two questions: what share of the due dates is met, and by how many days does the team usually miss them?

It complements the [Due Date Scatterplot](./graphique-nuage-points-echeances.md), which places each gap at its due date. The histogram leaves the date out and adds up the issues with the same gap, whatever their due date. You see the shape of the distribution at a glance: where the issues concentrate, how far the tail of delays goes, and which gap comes back often. To know which due date was missed, go back to the scatterplot.

It also counts the issues that are still open, whereas the scatterplot only covers finished issues. For an open issue, the gap is measured up to today: a negative gap is the time left, not an early finish. To judge only the due dates already settled, keep only the done steps in the Step(s) filter.

## Who it is for {#pour-qui}

- **Product Owner, delivery manager**: know what margin to add to a date before announcing it.
- **Team, Scrum Master, agile coach**: spot the delays that come back, open the issues concerned and discuss them in the retrospective.
- **Manager**: check that due dates are realistic, neither too tight nor set months ahead.

## How to get there {#comment-y-acceder}

Product header › Charts › Due Date Histogram.

## What you see {#ce-que-vous-voyez}

TO COMPLETE FROM THE ENGLISH CAPTURE: figure 95, labels of the axes and of the Filters panel.

| Element | What it shows |
| --- | --- |
| The bars | One bar per gap, in working days: its height is the number of issues with that gap, repeated above it. Left of zero, the issues are early; right of zero, late. |
| The colors | Green: early. Yellow: on the day itself. Orange: a few days late. Red: a longer delay. These are the colors of the Due Date Scatterplot. |
| The 25 %, 50 %, 75 %, 85 % and 98 % lines | The percentiles of the gap: 85 % of the issues have at most the gap of the 85 % line. The value in days is not written: read it on the horizontal axis. |
| The navigation bar | Above the chart, an overview of all the gaps. |
| Multiple selection | Above the chart, the switch that lets you list the issues of several bars at once. |
| The Filters panel | On the left. The ‹ arrow folds the panel. |

## What you can do {#ce-que-vous-pouvez-faire}

TO COMPLETE FROM THE ENGLISH CAPTURE: labels and figures 96 to 98.

## How to read it {#comment-le-lire}

Read the histogram in four steps:

1. **The zero**: compare what is on the left, early, with what is on the right, late. The first percentile line to the right of zero says what share of the issues overruns little, and by how much.
2. **The peaks**: the highest bar gives the most frequent gap. First check whether it is made of finished issues or of open issues whose due date is close.
3. **The tail on the right**: the isolated red bars are the longest delays. They often count a single issue: open them one by one.
4. **The tail on the left**: issues finished weeks early show due dates set too far away.

## Use cases {#cas-dusage}

TO COMPLETE FROM THE ENGLISH CAPTURE.

## Signals to watch {#signaux-a-surveiller}

| Signal | What it may indicate |
| --- | --- |
| A long tail on the right | Blockers, dependencies, or open issues whose due date nobody has reviewed. |
| A second peak on the late side | A cause that comes back: a postponed release, a pending validation. |
| A long tail on the left | Due dates set with too much margin, or issues brought forward regardless of their date. |
| A very high bar just before zero | Many issues due on the same date, all to be finished at the same time. |
| The 50 % line to the right of zero | More than one issue in two is late: due dates are no longer credible. |
| A wide gap between the 85 % and 98 % lines | Rare but very long delays: a margin is not enough, they need separate treatment. |
| Very few bars | Few issues have a due date in Jira: do not draw conclusions for the whole team. |

## Alice’s analysis {#lanalyse-dalice}

TO COMPLETE FROM THE ENGLISH CAPTURE: sections of the report, figure 99 and example.

## Good to know {#bon-a-savoir}

- Only the issues that have a due date in Jira appear.
- The gap is counted in working days, as on the Due Date Scatterplot: 22 days late on September 30 lead to October 30, that is 30 calendar days.
- The Due Date Scatterplot only counts finished issues. To compare the two charts, keep only the done steps.
- As long as open issues are counted, the chart changes every day, even if nothing moves in Jira: their gap grows by one day every working day.
- The values proposed when the chart opens come from the default settings of the product: see [2.9 Product settings — Default Settings](./produit-reglages.md#reglages-par-defaut).

## See also {#voir-aussi}

[2.5 The charts](./produit-graphiques.md) · [2.5.15 Due Date Scatterplot](./graphique-nuage-points-echeances.md) · [2.5.3 Flow Time Histogram](./graphique-histogramme-temps-flux.md) · [2.5.10 Aging](./graphique-vieillissement.md) · [2.5.8 Flow Time Breakdown](./graphique-flux-par-etape.md) · [2.6 The issues list](./produit-liste-tickets.md) · [2.9 Product settings — Default Settings](./produit-reglages.md#reglages-par-defaut)
