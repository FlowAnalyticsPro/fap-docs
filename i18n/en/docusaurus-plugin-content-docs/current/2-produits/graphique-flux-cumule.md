---
id: graphique-flux-cumule
slug: /graphique-flux-cumule
title: "2.5.14 Cumulative Flow"
sidebar_label: "2.5.14 Cumulative Flow"
sidebar_position: 5.14
guide_version: "8.1"
---

## What this chart is for {#a-quoi-sert-ce-graphique}

The Cumulative Flow chart shows the amount of work in each step of the workflow, over time. It answers two questions: does the work move steadily from one step to the next, and where does it build up?

It lets you see an imbalance take shape: a step that receives more work than it lets out grows wider week after week, well before lead times get longer.

The other charts look at the flow in a different way. The [Aging](./graphique-vieillissement.md) chart gives the age of each issue in progress, on a chosen date: it is the one that says which issues to deal with first. The [Flow Time Breakdown](./graphique-flux-par-etape.md) measures the time finished issues spent in each step. The [Throughput Run](./graphique-suivi-debit.md) counts the issues finished per period, without showing the work still in progress.

## Who it is for {#pour-qui}

- **Team, Scrum Master, agile coach**: spot the step where work builds up, and discuss it before lead times suffer.
- **Product Owner, delivery manager**: check that the team finishes as much work as it starts.
- **Manager**: see over several weeks the effect of an organizational change or of a limit on the work in progress.

## How to get there {#comment-y-acceder}

Product header › Charts › Cumulative Flow.

## What you see {#ce-que-vous-voyez}

TO COMPLETE FROM THE CAPTURE: bands, order, colors, legend, axes, tooltip, Multiple selection.

| Element | What it shows |
| --- | --- |
| The color bands | The work in each step. The thicker the band, the more work the step holds. |
| The Filters panel | On the left: the settings of the chart, then the issue filters. The ‹ arrow collapses the panel. |

## What you can do {#ce-que-vous-pouvez-faire}

The actions common to all charts (filter, show the table, see the detail of an issue) are described in [2.5 The charts](./produit-graphiques.md). The list of issues and the detailed view of an issue work as in the [Throughput Run](./graphique-suivi-debit.md#ce-que-vous-pouvez-faire). Specific to this chart:

TO COMPLETE FROM THE CAPTURE.

## How to read it {#comment-le-lire}

Read the chart from left to right, in four steps:

1. **All the work in progress**: look at the total thickness of the steps in progress. If it is stable, the team finishes as much as it starts. If it grows, the team starts more than it finishes.
2. **Each band**: look for the one that grows wider. Work enters it faster than it leaves: this is where the bottleneck forms.
3. **The next band**: if it gets thinner while the previous one grows, the later step is short of work while the earlier one has too much.
4. **The plateaus and the jumps**: flat bands show work that no longer moves, a sudden jump shows work moved in batches or a bulk update.

Look at the thickness of a band, not at how high it sits: the bands are stacked, and one can rise only because those below it grow wider.

The chart says where work builds up, not why, nor on which issues. Then open the [Aging](./graphique-vieillissement.md) chart to find out which ones to deal with first.

## Use cases {#cas-dusage}

| Situation | What the chart shows | What you conclude |
| --- | --- | --- |
| The team feels overloaded although its throughput is not falling. | The total thickness of the steps in progress grows week after week. | It starts more work than it finishes: finish before starting, and limit the work in progress. |
| Issues wait a long time for a review or a test. | The band of that step grows wider, the next one gets thinner. | The bottleneck is there: focus the team’s help on it rather than sending it more work. |
| The team limited its work in progress two months ago. | The bands of the steps in progress get thinner, then stay stable. | The limit holds: confirm the effect on lead times with the [Flow Time Trend](./graphique-tendance-temps-flux.md). |
| You are preparing the retrospective. | A band starts to grow wider on a specific date. | Look for what changed at that time: an absence, a new priority, an external dependency. |

## Signals to watch {#signaux-a-surveiller}

| Signal | What it may indicate |
| --- | --- |
| A band that grows wider and does not come back | A bottleneck: a step that cannot keep up with the previous ones. |
| All the steps in progress growing wider | Too much work started at the same time: flow times are about to get longer. |
| A band that is almost absent | A step that issues skip, or that is short of work. |
| Flat bands for several days | A general blocker, absences or statuses not updated in Jira. |
| A staircase shape | Work moved in batches: end of sprint, grouped release. |
| A sudden, isolated jump | A bulk update or a workflow change: check before you conclude. |

## Alice’s analysis {#lanalyse-dalice}

TO COMPLETE FROM THE CAPTURE.

## Good to know {#bon-a-savoir}

- The steps and their order come from the workflow of the product: see [2.9 Product settings — Workflow](./produit-reglages.md#flux-dactivite). A step in the wrong category distorts the reading.
- The values proposed when the chart opens come from the default settings of the product: see [2.9 Product settings — Default Settings](./produit-reglages.md#reglages-par-defaut).

## See also {#voir-aussi}

[2.5 The charts](./produit-graphiques.md) · [2.5.10 Aging](./graphique-vieillissement.md) · [2.5.8 Flow Time Breakdown](./graphique-flux-par-etape.md) · [2.5.1 Throughput Run](./graphique-suivi-debit.md) · [2.5.7 Flow Time Trend](./graphique-tendance-temps-flux.md) · [2.6 The issues list](./produit-liste-tickets.md) · [2.9 Product settings — Default Settings](./produit-reglages.md#reglages-par-defaut)
