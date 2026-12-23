---
id: graphique-tendance-temps-flux
slug: /graphique-tendance-temps-flux
title: "2.5.7 Flow Time Trend"
sidebar_label: "2.5.7 Flow Time Trend"
sidebar_position: 5.07
guide_version: "8.1"
video: ho63u6Aflyo
---

## What this chart is for {#a-quoi-sert-ce-graphique}

The Flow Time Trend tracks the flow time over the period, cycle by cycle: for the issues finished during each cycle, a column shows the 25%, 50%, 75%, 85% and 98% percentiles and the average. A second chart gives the share of the flow time spent blocked. It answers two questions: do the usual lead times and the long lead times move in the same direction, and how much of these lead times comes from blockers?

It complements the other flow time charts: the [Flow Time Scatterplot](./graphique-nuage-points-temps-flux.md) shows each issue at its date; the [Flow Time Evolution](./graphique-evolution-temps-flux.md) sums up each month as a box, with its quartiles and its extremes; the [Flow XmR Chart](./graphique-carte-xmr-temps-flux.md) tells whether the process is stable. The Trend splits the period into cycles of the length you choose and follows, cycle after cycle, the median lead time, the long lead times (85% and 98%) and the weight of blockers.

## Who it is for {#pour-qui}

- **Product Owner, delivery manager**: check, cycle after cycle, that the announced lead time (the 85% for example) can still be met.
- **Scrum Master, agile coach**: follow the effect of improvement actions on the long lead times and on blockers, and discuss it in the retrospective, at the pace of the sprints.
- **Manager**: see whether a change in organization or practice has bent the flow time.

## How to get there {#comment-y-acceder}

Product header › Charts › Flow Time Trend.

## What you see {#ce-que-vous-voyez}

<figure>

![The Flow Time Trend, with the detail of a cycle](/img/fiches/graphique-tendance-temps-flux/en/figure-50.png)

<figcaption>Figure 50 – The Flow Time Trend</figcaption>
</figure>

| Element | What it shows |
| --- | --- |
| The columns | One column per cycle (horizontal axis), on the flow time in days (vertical axis) of the issues finished during the cycle. The vertical axis takes the name of the time measured, for example the cycle time. |
| The colored bands | Each column is split into percentile bands: 0–25%, 25–50%, 50–75%, 75–85% and 85–98%. The top of each band is the percentile of the cycle: the top of the 25–50% band is the median, the top of the column the 98%. |
| The Average line | The average flow time of the cycle. |
| The legend | The bands and the average. |
| The navigation bar | Above the chart, an overview of all the cycles. |
| Multiple selection | Above the chart, the switch that lists the issues of several cycles at once. |
| Share of flow time blocked, by cycle | Below the chart, for each cycle, the share of its flow time spent blocked, with the end date of the cycle. The arrow next to the title collapses this chart. |
| The distribution type | At the bottom, the shape of the flow time distribution, which tells whether its variability is under control. |
| The Filters panel | On the left: Period, Cycle, Begin Step, End Step, Blocked time, Group by, then the issue filters. The ‹ arrow collapses the panel. |

## What you can do {#ce-que-vous-pouvez-faire}

The actions common to all charts (filter, show the table, ask Alice for an analysis) are described in [2.5 The charts](./produit-graphiques.md). Period, Begin Step, End Step, Blocked time and the issue filters work as in the [Flow Time Histogram](./graphique-histogramme-temps-flux.md#ce-que-vous-pouvez-faire). The list of issues and the detailed view of an issue work as in the [Throughput Run](./graphique-suivi-debit.md#ce-que-vous-pouvez-faire). Specific to this chart:

- **Choose the length of the cycles**: in Cycle, Weekly, Every 2 weeks, Every 3 weeks, Monthly or Yearly. Take for example the length of your sprints.
- **Read the detail of a cycle**: hover over its column to see its dates, its number of issues, its 98%, 85%, 75%, 50% and 25% percentiles in days, its average and the share of its flow time spent blocked.
- **See what blockers cost**: with Blocked time set to Excluded, the chart shows Excluding blocked time and a message gives the cycle with the largest gap, with its 85% in total time and excluding blocked time, and the share of the flow time blocked over the period.
- **Group the issues**: in Group by, replace the percentiles with Issue Type, Priority, Resolution, Feature, Version, Component or Label. Each column then shows the average of the cycle, split according to the share of each group; the tooltip gives, for a group, its share of the average of the cycle, its own average and its number of issues.
- **Zoom on a few cycles**: drag the handles of the navigation bar, or the mouse across the chart; the − button returns to the whole period.
- **List the issues of a cycle**: click its column. The list opens on the right, under the dates of the cycle and its number of issues. It gives in particular, for each issue, its flow time, its end date, its time blocked in the flow and its time excluding blocked time; Columns adds others, and a button detaches it into a window you can move.
- **See the detail of an issue**: click an issue in the list. Its detailed view gives its times, its efficiency, its flagged time and its path step by step; the arrows move to the previous or next issue, and the Open the issue in Jira button opens it in Jira.
- **List the issues of several cycles**: turn on Multiple selection, then Shift + click on other columns. The list shows the number of columns selected and groups the issues by cycle.
- **Understand the distribution type**: click the ⓘ next to it. A window explains its impacts and the recommended actions.
- **Export the chart**: the … button exports it as an image (PNG, JPG, SVG or PDF) or as data (JSON, CSV, XLSX, HTML or PDF), or prints it (Print); the icon next to it shows it full screen.

<figure>

![The issues of three selected cycles, in the list on the right](/img/fiches/graphique-tendance-temps-flux/en/figure-51.png)

<figcaption>Figure 51 – The issues of several selected cycles</figcaption>
</figure>

<figure>

![The detailed view of an issue, with the tooltip of the Open the issue in Jira button](/img/fiches/graphique-tendance-temps-flux/en/figure-52.png)

<figcaption>Figure 52 – The detailed view of an issue</figcaption>
</figure>

## How to read it {#comment-le-lire}

Read the chart in four steps:

1. **The median**: follow the top of the 25–50% band from cycle to cycle. It gives the usual lead time: if it goes up, the team is slowing down; if it goes down, it is speeding up.
2. **The long lead times**: follow the top of the 75–85% and 85–98% bands. They are what the announced lead times are made of. A column that grows at the top while the median does not move points to a few very long issues, not to a general slowdown.
3. **The average compared with the median**: an Average line well above the 25–50% band reveals a long tail: a few very long issues pull the average up.
4. **The blockers**: compare the column with the share of time blocked of the same cycle. A long cycle with a high blocked share calls for dealing with blockers rather than speeding up the work.

Keep in mind the number of issues of each cycle, given in the tooltip: percentiles computed on a few issues say little.

## Use cases {#cas-dusage}

| Situation | What the chart shows | What you conclude |
| --- | --- | --- |
| The team announces its lead times with the 85%. | The top of the 75–85% band has been rising for several cycles, while the median stays stable. | The announced lead time can no longer be met: look for the long issues of the last cycles and what held them back, then review the announced lead time. |
| One cycle clearly stands out. | A column much higher than the others, with a high share of time blocked. | Issues that stayed blocked for a long time were finished in that cycle: open the cycle to find them and draw a blocker management rule from them. |
| You want to know whether blockers make the lead times. | With Blocked time set to Excluded, the message shows a much lower 85% excluding blocked time. | Blockers weigh heavily: dealing with them will reduce lead times more than speeding up the work itself. |
| You wonder which issue type makes lead times longer. | With Group by set to Issue Type, one type takes the largest share of the highest columns. | This issue type is too large or too variable: split it more finely or follow it separately. |

## Signals to watch {#signaux-a-surveiller}

| Signal | What it may indicate |
| --- | --- |
| A median that rises several cycles in a row | A flow time that is getting worse: larger issues, more waiting, too much work in progress. |
| An 85% or a 98% that rises while the median is stable | A few very long issues: aging work in progress, blockers not dealt with. |
| A widening gap between the median and the 98% | Lead times that are less and less predictable. |
| An average well above the median | A long tail of very long issues. |
| A high share of time blocked | Blockers that last: dependencies, waiting for validation, changing priorities. |
| A cycle with very few issues | Unreliable percentiles for that cycle. |

## Alice’s analysis {#lanalyse-dalice}

On this chart, Alice produces a report in several parts, which recalls at the top the period, the measured flow, the cycle, the issue types and the filters of the chart:

- **Synthesis**: the cycle, the number of cycles with finished issues, the number of issues, the P50, the P85 and the average, with an overall comment.
- **Percentile trend**: for the P50 and the P85, the direction (for example improving or getting worse), the first and last cycle with issues, the variation, the best and the worst cycle, then a table per cycle (issues, P50, P85, average).
- **Dispersion**: how the gap between the P98 and the P50 evolves, and the ratio of the average to the P50, with their interpretation.
- **Atypical cycles**: the cycles that stand out (P85 or P50 peak, clear improvement), with their figures and a comment.
- **Empty cycles or cycles with few issues**.
- **Risks**, with their likelihood and impact, **Recommendations** ranked by priority, with their expected impact, **Questions for the retrospective** and **Missing data**.

The report can be downloaded as HTML or PDF.

<figure>

![Alice’s analysis of the Flow Time Trend, with its header and the synthesis](/img/fiches/graphique-tendance-temps-flux/en/figure-53.png)

<figcaption>Figure 53 – Alice’s analysis of the Flow Time Trend</figcaption>
</figure>

**Example.** Over 14 two-week cycles, Alice finds that overall predictability is deteriorating despite a slightly better median: the P50 goes from 19 to 16 days (−16%), while the P85 gets worse, from 42 to 63 days (+50%), with a worst cycle at 281 days. She sees the dispersion widening: the gap between the P98 and the P50 reaches 112 days over the period, and the ratio of the average to the P50 is 1.96. She flags four atypical cycles, among them a P85 peak that points to old work finally being flushed and a P50 peak that shows a general slowdown. She sees two risks: unreliable SLE commitments and an accumulation of aging work. She recommends establishing an active aging policy for work in progress and standardizing item sizing and type handling.

**How to use it.** Start from the synthesis, then compare the percentile trend and the dispersion with the [Signals to watch](#signaux-a-surveiller) table. Open the atypical cycles to see their issues, and decide with the team whether it is a one-off event or a trend. The questions for the retrospective are a good starting point for this discussion.

## Good to know {#bon-a-savoir}

- Each column sums up a cycle: to see the issues one by one and their date, open the [Flow Time Scatterplot](./graphique-nuage-points-temps-flux.md); for the quartiles and the extremes of each month, the [Flow Time Evolution](./graphique-evolution-temps-flux.md); to know whether the process is stable, the [Flow XmR Chart](./graphique-carte-xmr-temps-flux.md).
- Only finished issues are counted, in the cycle in which they finished. An issue in progress for a long time does not appear yet: follow it with the [Aging](./graphique-vieillissement.md) chart.
- With Blocked time set to Excluded, the flow time excluding blocked time is a projection: it feeds neither the service level expectation, nor the forecast, nor the dashboard cards.
- Flow times are counted in working days, according to the product calendar: see [2.9 Product settings](./produit-reglages.md).
- The values proposed when the chart opens (period, steps, filters) come from the default settings of the product: see [2.9 Product settings — Default Settings](./produit-reglages.md#reglages-par-defaut).
- In Table mode, each column is a cycle, named by its end date: its 25%, 50%, 75%, 85% and 98% percentiles, its average, its number of issues and the share of its flow time blocked. The Chart button returns to the chart.

## See also {#voir-aussi}

[2.5 The charts](./produit-graphiques.md) · [2.5.4 Flow Time Scatterplot](./graphique-nuage-points-temps-flux.md) · [2.5.5 Flow Time Evolution](./graphique-evolution-temps-flux.md) · [2.5.6 Flow XmR Chart](./graphique-carte-xmr-temps-flux.md) · [2.5.8 Flow Time Breakdown](./graphique-flux-par-etape.md) · [2.6 The issues list](./produit-liste-tickets.md) · [2.9 Product settings — Default Settings](./produit-reglages.md#reglages-par-defaut)
