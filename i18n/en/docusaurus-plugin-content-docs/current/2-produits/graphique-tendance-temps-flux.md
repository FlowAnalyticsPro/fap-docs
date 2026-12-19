---
id: graphique-tendance-temps-flux
slug: /graphique-tendance-temps-flux
title: "2.5.7 Flow Time Trend"
sidebar_label: "2.5.7 Flow Time Trend"
sidebar_position: 5.07
guide_version: "8.1"
---

## What this chart is for {#a-quoi-sert-ce-graphique}

The Flow Time Trend follows how the flow time of the done issues changes over time, as trend curves that smooth out the variations from one issue to the next. It answers one question: is the flow time improving, getting worse or staying stable?

It complements the other flow time charts: the [Flow Time Scatterplot](./graphique-nuage-points-temps-flux.md) shows each issue at its date; the [Flow Time Evolution](./graphique-evolution-temps-flux.md) sums up each month with a box; the [Flow XmR Chart](./graphique-carte-xmr-temps-flux.md) tells whether the process is stable. The Trend gives the direction at a glance.

## Who it is for {#pour-qui}

- **Product Owner, delivery manager**: check that the announced lead times remain achievable.
- **Scrum Master, agile coach**: follow the effect of improvement actions on the flow time, and discuss it in retrospectives.
- **Manager**: see whether a change of organization or practice has bent the flow time.

## How to get there {#comment-y-acceder}

Product header › Charts › Flow Time Trend.

## What you see {#ce-que-vous-voyez}

| Element | What it shows |
| --- | --- |
| The trend curves | How the flow time of the done issues, in days, changes over time. The vertical axis takes the name of the time measured, for example the cycle time. |
| The legend | Each curve of the chart. |
| Multiple selection | Above the chart, the switch that lets you list the issues of several points at once. |
| The Filters panel | On the left: Period, Begin Step, End Step, then the issue filters. The ‹ arrow collapses the panel. |

## What you can do {#ce-que-vous-pouvez-faire}

The actions common to all charts (filter, show the table, ask Alice for an analysis) are described in [2.5 The charts](./produit-graphiques.md). Period, Begin Step, End Step and the issue filters work as in the [Flow Time Histogram](./graphique-histogramme-temps-flux.md#ce-que-vous-pouvez-faire). The list of issues and the detailed view of an issue work as in the [Throughput Run](./graphique-suivi-debit.md#ce-que-vous-pouvez-faire). Specific to this chart:

- **Choose the time measured**: with Begin Step and End Step, switch for example from the cycle time to the lead time. The curves are recomputed.
- **Read the detail of a point**: move the mouse over the curve to see its value.
- **List the issues of a point**: click it. The list opens on the right; Columns adds other columns to it.
- **See the detail of an issue**: click an issue in the list. Its detailed view gives its times, its efficiency, its flagged time and its path step by step; the Open the issue in Jira button opens it in Jira.
- **Export the chart**: the … button exports or prints it; the icon next to it shows it full screen.

## How to read it {#comment-le-lire}

Read the chart in three steps:

1. **The direction**: follow the curves from left to right. If they rise, the team is going slower; if they fall, faster.
2. **The gap between the curves**: if it widens, lead times become less predictable; if it narrows, more predictable.
3. **The breaks**: a sharp change of slope often matches an event (change of organization, holidays, closing of old issues). Click the curve at that spot to see the issues involved.

A trend smooths out the variations: check it on the Scatterplot before drawing a conclusion.

## Use cases {#cas-dusage}

| Situation | What the chart shows | What you conclude |
| --- | --- | --- |
| The team limited its work in progress three months ago. | Since then, the curves go down. | The action pays off: keep it up, and review the announced lead times on the period after the change. |
| A customer feels the team delivers more and more slowly. | The curves have been rising for several weeks. | The slowdown is real: look for its cause with the team (bigger issues, more waiting, too much work in progress). |
| You want to know whether lead times come from the work or from the wait before starting. | With the backlog as begin step, the curves are clearly higher than with the cycle time. | Waiting before the start weighs heavily: review how the backlog is fed. |

## Signals to watch {#signaux-a-surveiller}

| Signal | What it may indicate |
| --- | --- |
| Curves that rise over time | A flow time getting worse: bigger issues, more waiting, too much work in progress. |
| A widening gap between the curves | Lead times less and less predictable. |
| A break in the slope | A one-off event or a change of organization. |
| A sudden drop | Issues closed without going through the flow, or a change of scope. |

## Alice’s analysis {#lanalyse-dalice}

On this chart, Alice produces a report in several parts, taken from the capture.

The report can be downloaded as HTML or PDF.

**How to use it.** Start from the synthesis, then compare the trend it describes with the [Signals to watch](#signaux-a-surveiller) table. Open the periods mentioned to see their issues, and decide with the team whether it is a one-off event or an underlying trend.

## Good to know {#bon-a-savoir}

- A trend smooths out the variations: to see the issues one by one, open the [Flow Time Scatterplot](./graphique-nuage-points-temps-flux.md); for the spread of each month, the [Flow Time Evolution](./graphique-evolution-temps-flux.md); to know whether the process is stable, the [Flow XmR Chart](./graphique-carte-xmr-temps-flux.md).
- Only done issues are counted. An issue in progress for a long time does not show yet: follow it with the Aging chart.
- Flow times are counted in working days, according to the product calendar: see [2.9 Product settings](./produit-reglages.md).
- The values offered when the chart opens (period, steps, filters) come from the product default settings: see [2.9 Product settings — Default Settings](./produit-reglages.md#reglages-par-defaut).

## See also {#voir-aussi}

[2.5 The charts](./produit-graphiques.md) · [2.5.4 Flow Time Scatterplot](./graphique-nuage-points-temps-flux.md) · [2.5.5 Flow Time Evolution](./graphique-evolution-temps-flux.md) · [2.5.6 Flow XmR Chart](./graphique-carte-xmr-temps-flux.md) · [2.6 The issues list](./produit-liste-tickets.md) · [2.9 Product settings — Default Settings](./produit-reglages.md#reglages-par-defaut)
