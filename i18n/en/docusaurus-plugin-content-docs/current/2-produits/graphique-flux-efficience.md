---
id: graphique-flux-efficience
slug: /graphique-flux-efficience
title: "2.5.9 Flow Efficiency"
sidebar_label: "2.5.9 Flow Efficiency"
sidebar_position: 5.09
guide_version: "8.1"
---

<!-- Draft written before the captures: what is specific to the chart (number of charts and titles, elements, settings, hover, export, Alice’s report) is to be adjusted from the EN capture. -->

## What this chart is for {#a-quoi-sert-ce-graphique}

The Flow Efficiency chart shows the efficiency of the issues finished over the period, that is, the share of their time spent in active work steps rather than waiting. An efficiency of 40 % means that an issue was worked on 40 % of the time and waited for the rest. It answers a simple question: do our lead times come from work or from waiting?

It complements the other flow charts: the [Flow Time Histogram](./graphique-histogramme-temps-flux.md) and the [Flow Time Scatterplot](./graphique-nuage-points-temps-flux.md) show how long the issues take, without saying what this time is made of. The Flow Efficiency chart gives the active share of it. The [Flow Time Breakdown](./graphique-flux-par-etape.md) then shows in which steps the waiting happens. The Aging chart, for its part, covers the issues still in progress.

## Who it is for {#pour-qui}

- **Scrum Master, agile coach**: show your team how much waiting weighs in its lead times, and discuss it in the retrospective.
- **Product Owner, delivery manager**: know whether shorter lead times call for less waiting or for smaller issues.
- **Manager**: act on handoffs, validations and dependencies, then check the effect of these actions.

## How to get there {#comment-y-acceder}

Product header › Charts › Flow Efficiency.

## What you see {#ce-que-vous-voyez}

<!-- Figure 61: the chart, to be made from the capture. -->

| Element | What it shows |
| --- | --- |
| The chart <!-- shape, axes, markers and legend to be taken from the capture; one part per chart if there are several --> | The efficiency of the issues finished over the period, as a percentage. |
| The Filters panel | On the left: the period and the settings of the chart, then the issue filters. The ‹ arrow collapses the panel. <!-- settings to be taken from the capture --> |

## What you can do {#ce-que-vous-pouvez-faire}

The actions common to all charts (filter, show the table, ask Alice for an analysis) are described in [2.5 The charts](./produit-graphiques.md). The period and the issue filters work as in the [Flow Time Histogram](./graphique-histogramme-temps-flux.md#ce-que-vous-pouvez-faire). The list of issues and the detailed view of an issue work as in the [Throughput Run](./graphique-suivi-debit.md#ce-que-vous-pouvez-faire). Specific to this chart:

<!-- To be taken from the capture: specific settings, hover, multiple selection, zoom, export, full screen. -->

- **List the issues behind a value**: click an element of the chart. The list of its issues opens on the right.
- **See the detail of an issue**: click an issue in the list. Its detailed view gives its times, its efficiency, its flagged time and its path step by step, which shows where it waited; the arrows move to the previous or next issue, and the Open the issue in Jira button opens it in Jira.

<!-- Figures: selected issues, detailed view of an issue. -->

## How to read it {#comment-le-lire}

Read the chart in three steps:

1. **The level**: a low efficiency means that the issues spend more time waiting than being worked on. The first lever is then waiting, not the speed of work.
2. **The spread**: issues with a similar efficiency follow a comparable path. Very different efficiencies show that some issues wait a lot and others hardly at all: open the least efficient ones.
3. **The plausibility**: a very high efficiency with long lead times should raise doubts. Waiting is probably hidden in steps declared as active.

Always read the efficiency together with the flow time: a short issue may have a low efficiency without it being a problem, and a very long issue may have a high one. Keep in mind the number of issues as well: on a few issues, the efficiency says little.

## Use cases {#cas-dusage}

| Situation | What the chart shows | What you conclude |
| --- | --- | --- |
| Lead times are long and your team thinks it lacks people. | The efficiency of most issues is low. | The issues wait more than they are worked on: reduce waiting before adding capacity. |
| Lead times are long, but your team sees no waiting. | The efficiency is very high. | Waiting is hidden in active steps, or the issues are too large: open the Flow Time Breakdown and review the settings of the steps. |
| A few issues have been badly delayed. | These issues have a clearly lower efficiency than the others. | They waited: look for where, in their path step by step. |
| Your team has limited its work in progress. | From one period to the next, the efficiency goes up. | The issues wait less: the action is paying off; confirm it on the flow time. |

## Signals to watch {#signaux-a-surveiller}

| Signal | What it may indicate |
| --- | --- |
| A low efficiency on most issues | Too much work in progress, queues between steps. |
| An efficiency close to 100 % on almost all issues | Waiting steps missing from the workflow or declared as active: a measure that is too flattering. |
| Issues at 0 % | Issues that went through no active step: skipped steps, or issues closed without work. |
| Very different efficiencies from one issue to another | An irregular path: urgent work that jumps the queue, issues set aside. |
| An efficiency that drops from one period to the next | Waiting that settles in: slower validations, dependencies, changing priorities. |

## Alice’s analysis {#lanalyse-dalice}

<!-- Parts of the report, possible note on the last 3 months, real example and figure: to be taken from the EN capture. -->

On this chart, Alice analyzes the efficiency of the issues finished over the period, in a report made of several parts.

The report can be downloaded as HTML or PDF.

**How to use it.** Start from the synthesis, then compare what Alice says about the efficiency with the [Signals to watch](#signaux-a-surveiller) table. Open the least efficient issues to see where they waited, and decide with your team which waiting to reduce first.

## Good to know {#bon-a-savoir}

- The efficiency depends on the settings of the steps: for each WIP step, a switch indicates whether it is active work or waiting. See [2.9 Product settings](./produit-reglages.md).
- Waiting that happens in an active step (an issue in review that nobody looks at) counts as work. The real efficiency is then lower than the one shown.
- A low efficiency is not your team’s fault: it shows that the work waits between two steps. Aiming for 100 % makes no sense; follow its progress instead.
- Only the issues finished over the period are counted. An issue in progress for a long time does not appear yet: follow it with the Aging chart.
- Times are counted in working days, according to the product calendar: see [2.9 Product settings](./produit-reglages.md).
- The values proposed when the chart opens (period, filters) come from the default settings of the product: see [2.9 Product settings — Default Settings](./produit-reglages.md#reglages-par-defaut).

## See also {#voir-aussi}

[2.5 The charts](./produit-graphiques.md) · [2.5.3 Flow Time Histogram](./graphique-histogramme-temps-flux.md) · [2.5.4 Flow Time Scatterplot](./graphique-nuage-points-temps-flux.md) · [2.5.8 Flow Time Breakdown](./graphique-flux-par-etape.md) · [2.4 The dashboards](./produit-tableaux-de-bord.md) — Efficiency card · [2.6 The issues list](./produit-liste-tickets.md) · [2.9 Product settings — Default Settings](./produit-reglages.md#reglages-par-defaut)
