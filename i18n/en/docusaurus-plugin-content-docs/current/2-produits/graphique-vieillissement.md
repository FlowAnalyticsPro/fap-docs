---
id: graphique-vieillissement
slug: /graphique-vieillissement
title: "2.5.10 Aging"
sidebar_label: "2.5.10 Aging"
sidebar_position: 5.10
guide_version: "8.1"
---

<!-- Draft written before the captures: the title and everything specific to the chart (shape, titles, how age is measured, markers, settings, hover, list columns, export, Alice’s report) must be adjusted on the EN capture. -->

## What this chart is for {#a-quoi-sert-ce-graphique}

The Aging chart shows the age of the issues still in progress: how long each one has been started without being finished. It answers a simple question: which issues should be unblocked or finished first?

The other flow charts look at the past: the [Flow Time Scatterplot](./graphique-nuage-points-temps-flux.md), the [Flow Time Breakdown](./graphique-flux-par-etape.md) and the [Flow Efficiency](./graphique-flux-efficience.md) chart only count finished issues. An issue that drags on appears there only at the end, when it is too late to act. The Aging chart shows it while there is still time. The Cumulative Flow chart, for its part, follows the amount of work in progress over time, without giving the age of each issue.

## Who it is for {#pour-qui}

- **Team, Scrum Master, agile coach**: spot every day, at the Daily, the issues that are aging and decide who helps finish them.
- **Product Owner, delivery manager**: see the issues that may exceed the usual lead time, and give notice before the due date.
- **Manager**: spot the blockers and dependencies that need their help.

## How to get there {#comment-y-acceder}

Product header › Charts › Aging.

## What you see {#ce-que-vous-voyez}

<!-- Figure 66: the chart, to be made from the capture. -->

| Element | What it shows |
| --- | --- |
| The chart <!-- shape, axes, markers and legend to be read on the capture; one part per chart if there are several --> | The age of the issues in progress. |
| The Filters panel | On the left: the chart settings, then the issue filters. The ‹ arrow collapses the panel. <!-- settings to be read; is there a Period? --> |

## What you can do {#ce-que-vous-pouvez-faire}

The actions common to all charts (filter, show the table, ask Alice for an analysis) are described in [2.5 The charts](./produit-graphiques.md). The issue filters work as in the [Flow Time Histogram](./graphique-histogramme-temps-flux.md#ce-que-vous-pouvez-faire). The list of issues and the detailed view of an issue work as in the [Throughput Run](./graphique-suivi-debit.md#ce-que-vous-pouvez-faire). Specific to this chart:

<!-- To be read on the capture: specific settings, hover, multiple selection, zoom, list columns, export, full screen. -->

- **List the issues behind a value**: click an element of the chart. The list of its issues opens on the right.
- **See the detail of an issue**: click an issue in the list. Its detailed view gives its times and its path step by step, which shows where it is stopped; the Open the issue in Jira button opens it in Jira.

<!-- Figures: selected issues, detailed view of an issue. -->

## How to read it {#comment-le-lire}

Read the chart in three steps:

1. **The oldest**: start with the oldest issues. They are the most likely to finish late, or never to finish.
2. **The comparison with the past**: compare their age with the usual flow time of finished issues. An issue in progress that is already older than most finished issues is an exception to deal with, not an “almost done” issue. <!-- If the chart shows percentiles: mention them here and link to 2.5.4 for how to read them. -->
3. **The place**: look for the step where the old issues are stopped. If they are all in the same place, the problem is in that step, not in the issues. <!-- keep depending on the shape of the chart -->

Age does not say why an issue is still in progress: it may be blocked, too large, waiting for an answer or forgotten. The chart says which issues to talk about; your team says why.

## Use cases {#cas-dusage}

| Situation | What the chart shows | What you conclude |
| --- | --- | --- |
| The Daily goes through people, not through the work. | A few issues clearly older than the others. | Start with them: what does it take to finish them today? |
| An issue has been “almost done” for weeks. | Its age exceeds the flow time of most finished issues. | The commitment is already at risk: split it, ask for help or tell the requester. |
| Your team wants to start a new issue. | Many issues in progress, several of them old. | Finish before starting: limit the work in progress. |
| Recent flow times are good, but requesters complain. | Very old issues, missing from the charts of finished issues. | The easy issues go first: the old ones will push the flow time up when they finish. |
| Issues stay in progress while nobody works on them. | Very high ages, with no movement. | Decide: resume them, move them back to the backlog or close them. |

## Signals to watch {#signaux-a-surveiller}

| Signal | What it may indicate |
| --- | --- |
| One issue much older than the others | A blocker, a dependency or a forgotten issue. |
| Many issues older than the usual flow time | Too much work in progress, lead times about to get worse. |
| Old issues stopped in the same step | A bottleneck: a review, validation or test that cannot keep up. |
| Ages that rise from one week to the next | Issues started faster than they are finished. |
| Ages of several months | Abandoned issues, or statuses no longer updated in Jira. |

## Alice’s analysis {#lanalyse-dalice}

On this chart, Alice analyzes the age of the issues in progress. <!-- Parts of the report, possible note on the period, figure and real example: to be read on the EN capture. -->

The report can be downloaded as HTML or PDF.

**How to use it.** Start from the issues Alice points out, then compare them with the [Signals to watch](#signaux-a-surveiller) table. Open their detailed view to see where they are stopped, and decide with your team on the next action for each one.

## Good to know {#bon-a-savoir}

- Only the issues in progress are counted. As soon as an issue is finished, it leaves this chart and joins those of finished issues, such as the [Flow Time Scatterplot](./graphique-nuage-points-temps-flux.md).
- The age of an issue is not its final flow time: it grows as long as the issue is not finished.
<!-- How age is measured (from which step, current step or total): to be read on the capture. -->
- Times are counted in working days, according to the product calendar: see [2.9 Product settings](./produit-reglages.md).
- The values proposed when the chart opens come from the default settings of the product: see [2.9 Product settings — Default Settings](./produit-reglages.md#reglages-par-defaut).
- The Aging card of the dashboard gives the average age of the issues to do or in progress: see [2.4 The dashboards](./produit-tableaux-de-bord.md). Its value may therefore differ from what this chart shows.

## See also {#voir-aussi}

[2.5 The charts](./produit-graphiques.md) · [2.5.4 Flow Time Scatterplot](./graphique-nuage-points-temps-flux.md) · [2.5.8 Flow Time Breakdown](./graphique-flux-par-etape.md) · [2.5.9 Flow Efficiency](./graphique-flux-efficience.md) · [2.4 The dashboards](./produit-tableaux-de-bord.md) — Aging card · [2.6 The issues list](./produit-liste-tickets.md) · [2.9 Product settings — Default Settings](./produit-reglages.md#reglages-par-defaut)
