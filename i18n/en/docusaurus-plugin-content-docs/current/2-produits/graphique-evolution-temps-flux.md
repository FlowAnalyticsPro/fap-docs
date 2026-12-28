---
id: graphique-evolution-temps-flux
slug: /graphique-evolution-temps-flux
title: "2.5.5 Flow Time Evolution"
sidebar_label: "2.5.5 Flow Time Evolution"
sidebar_position: 5.05
guide_version: "8.1"
video: axpzS4s9Lsw
---

## What this chart is for {#a-quoi-sert-ce-graphique}

The Flow Time Evolution follows, month by month, how the flow time of the completed issues is distributed: each month is summed up by a box, which places its median and its spread against the median flow time. It answers two questions: is the team going faster or slower than before, and are its lead times becoming more or less predictable?

It sits between the two other flow time charts: the [Flow Time Histogram](./graphique-histogramme-temps-flux.md) shows the distribution over the whole period, without the order in time; the [Flow Time Scatterplot](./graphique-nuage-points-temps-flux.md) shows each issue at its date; the Evolution sums up each month, to see the trend at a glance.

## Who it is for {#pour-qui}

- **Product Owner, delivery manager**: check that the announced lead time still holds month after month.
- **Scrum Master, agile coach**: follow the effect of improvement actions on the median and on the spread, and discuss it in the retrospective.
- **Manager**: compare lead times before and after a change in organization or practice.

## How to get there {#comment-y-acceder}

Product header › Charts › Flow Time Evolution.

## What you see {#ce-que-vous-voyez}

<figure>

![The Flow Time Evolution, with the detail of a month](/img/fiches/graphique-evolution-temps-flux/en/figure-42.png)

<figcaption>Figure 42 – The Flow Time Evolution</figcaption>
</figure>

| Element | What it shows |
| --- | --- |
| The boxes | One box per month (horizontal axis), on the flow time in days (vertical axis) of the issues completed in the month. The bottom and top of the box are the first and third quartiles: half of the month’s issues lie in between. The vertical axis takes the name of the time measured, for example the cycle time. |
| The white line in the box | The month’s median: half of the issues were completed in this time or less. |
| The whiskers | The minimum and maximum of the month. |
| The 25 %, 50 %, 75 %, 85 % and 98 % lines | The percentiles of the flow time over the whole period, with their value in days, to place each month against the whole. |
| The LCL, UCL, LNPL and UNPL lines | The control limits and the natural process limits, computed over the whole period: see the [Flow Time Scatterplot](./graphique-nuage-points-temps-flux.md#ce-que-vous-voyez). |
| The legend | Each line of the chart, with its value in days. |
| The navigation bar | Above the chart, a preview of all the months. |
| Multiple selection | Above the chart, the switch that lets you list the issues of several months at once. |
| The distribution type | Below the chart, the shape of the flow time distribution, which tells whether its variability is under control. |
| The Filters panel | On the left: Period, Begin Step, End Step, then the issue filters. The ‹ arrow collapses the panel. |

## What you can do {#ce-que-vous-pouvez-faire}

The actions common to all charts (filter, show the table, ask Alice for an analysis) are described in [2.5 The charts](./produit-graphiques.md). Period, Begin Step, End Step and the issue filters work as in the [Flow Time Histogram](./graphique-histogramme-temps-flux.md#ce-que-vous-pouvez-faire); this chart has no Blocked time, no Group by and no Average. The list of issues and the detailed view of an issue work as in the [Throughput Run](./graphique-suivi-debit.md#ce-que-vous-pouvez-faire). Specific to this chart:

- **Choose the time measured**: with Begin Step and End Step, compare for example the cycle time, from the first in-progress step, with the lead time, from a to-do step. The boxes, the lines and the distribution type are recomputed.
- **Read the detail of a month**: hover over its box to see its Max, Third Quartile, Median, First Quartile and Min, in days.
- **Zoom on a few months**: drag the handles of the navigation bar, or drag the mouse over the chart to select months; the − button returns to the whole period.
- **List the issues of a month**: click its box. The list opens on the right, under the name of the month and its number of issues. It gives for each issue its flow time, its end date and its flagged time (Flagged); Columns adds others.
- **See the detail of an issue**: click an issue in the list. Its detailed view gives its times, its efficiency, its flagged time and its path step by step; the arrows move to the previous or next issue, and the Open the issue in Jira button opens it in Jira.
- **List the issues of several months**: turn on Multiple selection, then Shift + click other boxes. The list shows the number of columns selected and groups the issues by month.
- **Understand the distribution type**: click the ⓘ next to it. A window explains its impacts and the recommended actions.
- **Export the chart**: the … button exports it as an image (PNG, JPG, SVG or PDF) or as data (JSON, CSV, XLSX, HTML or PDF), or prints it (Print); the icon next to it shows it full screen.

<figure>

![The issues of two selected months, grouped by month](/img/fiches/graphique-evolution-temps-flux/en/figure-43.png)

<figcaption>Figure 43 – The issues of two selected months</figcaption>
</figure>

<figure>

![The detailed view of an issue, with the tooltip of the Open the issue in Jira button](/img/fiches/graphique-evolution-temps-flux/en/figure-44.png)

<figcaption>Figure 44 – The detailed view of an issue</figcaption>
</figure>

## How to read it {#comment-le-lire}

Read the chart in four steps:

1. **The median**: follow the white line of the boxes from left to right. It gives the trend of the usual flow time: if it rises, the team is going slower; if it falls, faster.
2. **The height of the boxes**: the gap between the first and third quartiles measures the variability of the month. The lower and shorter the box, the shorter and more predictable the lead times.
3. **The boxes against the lines**: a box below the 50 % line is a month faster than the whole period; a box rising above the 85 % line is a month in which many issues exceeded the usual lead time.
4. **The whiskers**: a whisker beyond UCL or UNPL signals at least one issue outside the norm that month. Click the box to find it in the list.

Keep in mind the number of issues of each month, shown at the top of its list: a box built on a few issues says little.

## Use cases {#cas-dusage}

| Situation | What the chart shows | What you conclude |
| --- | --- | --- |
| The team limited its work in progress three months ago. | Since then, the medians go down and the boxes get shorter. | The action pays off: keep it, and narrow the period to after the change before reviewing the announced lead times. |
| A customer feels the team delivers more and more slowly. | Stable medians, but higher and higher whiskers. | The usual time does not move; a few very long issues spoil the overall impression: open these months and deal with these issues. |
| You want to know whether lead times come from the work or from the wait before starting. | With a to-do step as Begin Step, the boxes and the 85 % line rise clearly compared with the cycle time. | The wait before starting weighs heavily: review how the backlog is fed and what the team commits to start. |
| One month clearly stands out. | A box much higher than the others, with a whisker beyond UCL. | A one-off event (holidays, incident, closing of old issues): open the month to find the cause. |

## Signals to watch {#signaux-a-surveiller}

| Signal | What it may indicate |
| --- | --- |
| A median rising several months in a row | A flow time getting worse: bigger issues, more waiting, too much work in progress. |
| Boxes getting taller | Lead times less and less predictable. |
| A box going above the 85 % line | A month in which many issues exceeded the usual lead time. |
| Whiskers beyond UCL or UNPL | A few very long issues: a blocker, an external dependency, an issue forgotten or closed after the fact. |
| A month very different from the others | A one-off event: holidays, incident, change in organization, closing of old issues. |
| Boxes squashed at the bottom with long whiskers | A majority of fast issues and a tail of long ones: different kinds of work, to separate with the filters. |

## Alice’s analysis {#lanalyse-dalice}

On this chart, Alice produces a report in several parts:

- **Synthesis**: the evolution of the median and of the spread, and the months that stand out.
- **P50 trend (median)**: the trend (for example improving or mixed), the first and last P50, its change, the best and worst month.
- **IQR trend (spread)**: the same markers for the gap between the first and third quartiles.
- **Period detail**: a reminder of what an SLE (service level expectation) is, then a card per month with its IQR, its position against the whole and against the SLE, its minimum, its P25, P50 and P75 and its maximum, and a comment for the notable months.
- **Identified risks**, with their probability and impact, **Recommendations** ranked by priority, with their expected impact, **Retro questions** and **Analysis limits**.

The report can be downloaded as HTML or PDF.

<figure>

![Alice’s analysis of the Flow Time Evolution, with the period detail](/img/fiches/graphique-evolution-temps-flux/en/figure-45.png)

<figcaption>Figure 45 – Alice’s analysis of the Flow Time Evolution</figcaption>
</figure>

**Example.** The chart covers the whole period, but Alice limits her analysis to the last 3 months. She describes an improvement from September to November, with a median going from 15 to 7 days and an IQR down from 22 to 13 days, then a regression in December: median at 21 days, P75 at 62 days, IQR at 51.5 days and a maximum of 137 days beyond the UCL. She rates the trend of the median as mixed. She sees three risks: a loss of flow predictability, extreme outliers pointing to aging work, and a December P75 close to the SLE. She recommends investigating the December outliers and aging work, setting work-in-progress age alerts before issues reach the P75, and replicating the practices of the best month.

**How to use it.** Start from the synthesis, then compare the trends of the median and of the spread with the [Signals to watch](#signaux-a-surveiller) table. Open the months mentioned to see their issues, and decide with the team whether it is a one-off event or a trend. The retro questions are a good starting point for that discussion.

## Good to know {#bon-a-savoir}

- Each box sums up a month: to see the issues one by one and their date, open the [Flow Time Scatterplot](./graphique-nuage-points-temps-flux.md); for the shape of the distribution over the whole period, the [Flow Time Histogram](./graphique-histogramme-temps-flux.md).
- Only completed issues are counted, in the month they were completed. An issue in progress for a long time does not appear yet: follow it with the [Aging](./graphique-vieillissement.md) chart.
- This chart has no Blocked time filter: to measure what blockers cost, use the Flow Time Histogram or Scatterplot.
- Flow times are counted in working days, according to the product calendar: see [2.9 Product settings](./produit-reglages.md).
- Alice analyzes at most the last 3 months: if the period of the chart is longer, a note says so at the top of the report. Her figures, her control limits for example, may therefore differ from those of the chart.
- The values proposed when the chart opens (period, steps, filters) come from the default settings of the product: see [2.9 Product settings — Default Settings](./produit-reglages.md#reglages-par-defaut).
- In Table mode, each column is a month: its Max, Third Quartile, Median, First Quartile and Min. The Chart button returns to the chart.

## See also {#voir-aussi}

[2.5 The charts](./produit-graphiques.md) · [2.5.3 Flow Time Histogram](./graphique-histogramme-temps-flux.md) · [2.5.4 Flow Time Scatterplot](./graphique-nuage-points-temps-flux.md) · [2.5.6 Flow XmR Chart](./graphique-carte-xmr-temps-flux.md) · [2.5.7 Flow Time Trend](./graphique-tendance-temps-flux.md) · [2.5.17 Story Point vs Cycle Time](./graphique-poids-tickets-temps-cycle.md) · [2.6 The issues list](./produit-liste-tickets.md) · [2.9 Product settings — Default Settings](./produit-reglages.md#reglages-par-defaut)
