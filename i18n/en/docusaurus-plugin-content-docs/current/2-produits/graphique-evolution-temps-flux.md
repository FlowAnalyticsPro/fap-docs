---
id: graphique-evolution-temps-flux
slug: /graphique-evolution-temps-flux
title: "2.5.5 Flow Time Evolution"
sidebar_label: "2.5.5 Flow Time Evolution"
sidebar_position: 5.05
guide_version: "8.1"
---

## What this chart is for {#a-quoi-sert-ce-graphique}

The Flow Time Evolution follows, month by month, how the flow time of the completed issues is distributed. It answers one question: is the team going faster or slower than before, and are its lead times becoming more or less predictable?

It sits between the two other flow time charts: the [Flow Time Histogram](./graphique-histogramme-temps-flux.md) shows the distribution over the whole period, the [Flow Time Scatterplot](./graphique-nuage-points-temps-flux.md) shows each issue at its date; the Evolution sums up each month in a box, to see the trend at a glance.

## Who it is for {#pour-qui}

- **Product Owner, delivery manager**: check that the announced lead time still holds month after month.
- **Scrum Master, agile coach**: follow the effect of improvement actions on the median and on the spread, and discuss it in the retrospective.
- **Manager**: compare lead times before and after a change in organization or practice.

## How to get there {#comment-y-acceder}

Product header › Charts › Flow Time Evolution.

## What you see {#ce-que-vous-voyez}

| Element | What it shows |
| --- | --- |
| The boxes | One box per month (horizontal axis), on the flow time in days (vertical axis) of the issues completed in the month. The bottom and top of the box are the first and third quartiles: half of the month’s issues lie in between. |
| The line in the box | The month’s median: half of the issues were completed in this time or less. |
| The whiskers | The minimum and maximum of the month, outliers included. |
| The legend | Each element of the chart. |
| The distribution type | Below the chart, the shape of the flow time distribution, which tells whether its variability is under control. |
| The Filters panel | On the left: Period, Begin Step, End Step, Blocked time, then the issue filters. The ‹ arrow collapses the panel. |

## What you can do {#ce-que-vous-pouvez-faire}

The actions common to all charts (filter, show the table, ask Alice for an analysis) are described in [2.5 The charts](./produit-graphiques.md). Period, Begin Step, End Step, Blocked time and the issue filters work as in the [Flow Time Histogram](./graphique-histogramme-temps-flux.md#ce-que-vous-pouvez-faire). The list of issues and the detailed view of an issue work as in the [Throughput Run](./graphique-suivi-debit.md#ce-que-vous-pouvez-faire). Specific to this chart:

- **Read the detail of a month**: hover over its box to see the minimum, first quartile, median, third quartile and maximum, in days.
- **List the issues of a month**: click its box. The list opens on the right with the issues completed in the month.
- **See the detail of an issue**: click an issue in the list. Its detailed view gives its times, its efficiency and its path step by step; the Open the issue in Jira button opens it in Jira.
- **See what blocked time costs**: set Blocked time to Excluded and compare the boxes with those of the total time.
- **Understand the distribution type**: click the ⓘ next to it. A window explains its impacts and the recommended actions.
- **Export the chart**: the … button exports it as an image (Image) or as data (Data), or prints it (Print); the icon next to it shows it full screen.

## How to read it {#comment-le-lire}

Read the chart in three steps:

1. **The median**: follow the line of the boxes from left to right. It gives the trend of the usual flow time: if it rises, the team is going slower; if it falls, faster.
2. **The height of the boxes**: the gap between the first and third quartiles measures the variability. The lower and narrower the box, the shorter and more predictable the lead times.
3. **The whiskers and the unusual months**: a very high whisker signals at least one very long issue that month; a month very different from the others calls for a look at what happened. Open it to see its issues.

Keep the number of issues of each month in mind: a box built on three issues says little.

## Use cases {#cas-dusage}

| Situation | What the chart shows | What you conclude |
| --- | --- | --- |
| The team limited its work in progress three months ago. | Since then, the medians go down and the boxes get narrower. | The action pays off: keep it, and narrow the period to after the change before reviewing the announced lead times. |
| A customer feels the team delivers more and more slowly. | Stable medians, but higher and higher whiskers. | The usual time does not move; a few very long issues spoil the overall impression: open these months and deal with these issues. |
| Lead times seem to vary a lot from one month to the next. | Boxes of very different heights, some built on few issues. | Part of the gap comes from the small number of issues: widen the period or group the issue types before concluding. |
| One month clearly stands out. | A box much higher than the others. | A one-off event (holidays, incident, clean-up of old issues): open the month to find the cause. |

## Signals to watch {#signaux-a-surveiller}

| Signal | What it may indicate |
| --- | --- |
| A median rising several months in a row | A flow time getting worse: bigger issues, more waiting, too much work in progress. |
| Boxes getting taller | Lead times less and less predictable. |
| Very high whiskers | A few very long issues: a blocker, an external dependency, a forgotten or cleaned-up issue. |
| A month very different from the others | A one-off event: holidays, incident, change in organization, clean-up. |
| A median close to zero | Issues closed without going through the flow, or badly chosen steps. |
| Boxes squashed at the bottom with long whiskers | A majority of fast issues and a tail of long ones: different kinds of work, to separate with the filters. |

## Alice’s analysis {#lanalyse-dalice}

On this chart, Alice produces a report in several parts: a synthesis, the evolution of the median and of the spread month by month, the unusual months, the identified risks, recommendations ranked by priority, retro questions and the analysis limits.

The report can be downloaded as HTML or PDF.

**How to use it.** Start from the synthesis, then compare the evolution of the median and of the spread with the [Signals to watch](#signaux-a-surveiller) table. Open the months mentioned to see their issues, and decide with the team whether it is a one-off event or a trend. The retro questions are a good starting point for that discussion.

## Good to know {#bon-a-savoir}

- Each box sums up a month: to see the issues one by one and their date, open the [Flow Time Scatterplot](./graphique-nuage-points-temps-flux.md); for the shape of the distribution over the whole period, the [Flow Time Histogram](./graphique-histogramme-temps-flux.md).
- Only completed issues are counted, in the month they were completed. An issue in progress for a long time does not appear yet: follow it with the Aging chart.
- Flow times are counted in working days, according to the product calendar: see [2.9 Product settings](./produit-reglages.md).
- Alice analyzes at most the last 3 months: if the period of the chart is longer, a note says so at the top of the report.
- The values proposed when the chart opens (period, steps, filters) come from the default settings of the product: see [2.9 Product settings — Default Settings](./produit-reglages.md#reglages-par-defaut).

## See also {#voir-aussi}

[2.5 The charts](./produit-graphiques.md) · [2.5.3 Flow Time Histogram](./graphique-histogramme-temps-flux.md) · [2.5.4 Flow Time Scatterplot](./graphique-nuage-points-temps-flux.md) · [2.4 The dashboards](./produit-tableaux-de-bord.md) · [2.9 Product settings — Default Settings](./produit-reglages.md#reglages-par-defaut)
