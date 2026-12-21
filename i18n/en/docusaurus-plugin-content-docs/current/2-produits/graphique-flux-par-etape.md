---
id: graphique-flux-par-etape
slug: /graphique-flux-par-etape
title: "2.5.8 Flow Time Breakdown"
sidebar_label: "2.5.8 Flow Time Breakdown"
sidebar_position: 5.08
guide_version: "8.1"
---

<!-- Draft written before the captures: what is specific to the chart (titles of the two charts, elements, settings, tooltip, Alice’s report) and the EN title are to be checked on the EN capture. -->

## What this chart is for {#a-quoi-sert-ce-graphique}

The Flow Time Breakdown splits the flow time of the issues finished over the period according to the steps of the workflow: it shows how long the issues spend in each step. It answers a simple question: where is the time lost?

It complements the other flow time charts: the [Flow Time Histogram](./graphique-histogramme-temps-flux.md) and the [Flow Time Scatterplot](./graphique-nuage-points-temps-flux.md) show the flow time from end to end, issue by issue; the [Flow Time Trend](./graphique-tendance-temps-flux.md) follows how it evolves cycle after cycle. The Flow Time Breakdown opens up this flow time to show the share of each step, and so the step to deal with first. The Flow Efficiency chart, for its part, separates active work time from waiting time.

## Who it is for {#pour-qui}

- **Scrum Master, agile coach**: spot the step that slows the flow down and discuss it with your team in the retrospective.
- **Product Owner, delivery manager**: understand what the announced lead times are made of, and which step to act on to reduce them.
- **Manager**: see where waiting builds up between teams or activities, and check the effect of an organizational change on a step.

## How to get there {#comment-y-acceder}

Product header › Charts › Flow Time Breakdown.

## What you see {#ce-que-vous-voyez}

<!-- Figures 54 and 55: one figure per chart, from the capture. -->

| Element | What it shows |
| --- | --- |
| **First chart** <!-- title from the capture --> | The time spent in each step of the workflow by the issues finished over the period. |
| **Second chart** <!-- title from the capture --> | <!-- from the capture --> |
| Multiple selection | Above the chart, the switch that lists the issues of several elements at once. |
| The Filters panel | On the left: Period, Begin Step, End Step, Blocked time, then the issue filters. The ‹ arrow collapses the panel. |

## What you can do {#ce-que-vous-pouvez-faire}

The actions common to all charts (filter, show the table, ask Alice for an analysis) are described in [2.5 The charts](./produit-graphiques.md). Period, Begin Step, End Step, Blocked time and the issue filters work as in the [Flow Time Histogram](./graphique-histogramme-temps-flux.md#ce-que-vous-pouvez-faire). The list of issues and the detailed view of an issue work as in the [Throughput Run](./graphique-suivi-debit.md#ce-que-vous-pouvez-faire). Specific to this chart:

- **Read the detail of a step**: hover over it to see its values.
- **List the issues of a step**: click it. The list opens on the right; Columns adds other columns, and a button detaches it into a window you can move.
- **See the detail of an issue**: click an issue in the list. Its detailed view gives its times, its efficiency, its flagged time and its path step by step; the arrows move to the previous or next issue, and the Open the issue in Jira button opens it in Jira.
- **List the issues of several elements**: turn on Multiple selection, then Shift + click on other elements.
- **Export the chart**: the … button <!-- options from the capture -->.

<!-- Figures: selected issues, detailed view of an issue. -->

## How to read it {#comment-le-lire}

Read the chart in three steps:

1. **The longest step**: it weighs the most in the flow time. Reducing it shortens lead times first.
2. **The waiting steps**: a step where issues wait (to do, ready for the next step, waiting for validation) that takes a large share of the time points to a queue problem rather than a capacity problem.
3. **The spread within a step**: a step where some issues stay much longer than the others is unpredictable; open its issues to understand why.

Keep the number of issues in mind: on a few issues, the share of each step says little.

## Use cases {#cas-dusage}

| Situation | What the chart shows | What you conclude |
| --- | --- | --- |
| Lead times get longer for no obvious reason. | One step takes clearly more time than the others. | This step is the bottleneck: limit the work in progress there and focus your team’s help on it. |
| Your team thinks it lacks developers. | The time builds up in a waiting step, before or after development. | The problem comes from waiting, not from capacity: review the handoffs between steps. |
| You want to know whether blockers make the lead times. | With Blocked time set to Excluded, the time of one step drops clearly. | Blockers build up in this step: look for their cause (dependency, external validation). |
| An improvement action was carried out on a step. | Over two compared periods, the time of this step went down. | The action had the intended effect; check that another step has not taken over. |

## Signals to watch {#signaux-a-surveiller}

| Signal | What it may indicate |
| --- | --- |
| A step that takes the largest share of the flow time | A bottleneck: too much work in progress, a scarce skill, an external dependency. |
| A waiting step longer than the work steps | Queues between steps: handoffs, validations, changing priorities. |
| A step where a few issues stay a very long time | An unpredictable step: blockers, forgotten issues, issues that are too large. |
| A step whose time drops clearly excluding blocked time | Blockers concentrated on this step. |
| A step that many issues skip | A workflow that does not reflect your team’s actual practice. |

## Alice’s analysis {#lanalyse-dalice}

<!-- Parts of the report, real example and figure: from the EN capture (does the report cover one chart or both?). -->

On this chart, Alice produces a report in several parts, which recalls at the top the period, the measured flow, the issue types and the filters of the chart.

The report can be downloaded as HTML or PDF.

**How to use it.** Start from the synthesis, then compare what Alice says about the steps with the [Signals to watch](#signaux-a-surveiller) table. Open the step she points to in order to see its issues, and decide with your team what to do about this step.

## Good to know {#bon-a-savoir}

- Only the issues finished over the period are counted. An issue in progress for a long time does not appear yet: follow it with the Aging chart.
- With Blocked time set to Excluded, the flow time excluding blocked time is a projection: it feeds neither the service level expectation, nor the forecast, nor the dashboard cards.
- Times are counted in working days, according to the product calendar: see [2.9 Product settings](./produit-reglages.md).
- The values proposed when the chart opens (period, steps, filters) come from the default settings of the product: see [2.9 Product settings — Default Settings](./produit-reglages.md#reglages-par-defaut).

## See also {#voir-aussi}

[2.5 The charts](./produit-graphiques.md) · [2.5.3 Flow Time Histogram](./graphique-histogramme-temps-flux.md) · [2.5.4 Flow Time Scatterplot](./graphique-nuage-points-temps-flux.md) · [2.5.7 Flow Time Trend](./graphique-tendance-temps-flux.md) · [2.6 The issues list](./produit-liste-tickets.md) · [2.9 Product settings — Default Settings](./produit-reglages.md#reglages-par-defaut)
