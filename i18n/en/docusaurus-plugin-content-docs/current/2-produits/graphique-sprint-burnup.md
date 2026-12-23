---
id: graphique-sprint-burnup
slug: /graphique-sprint-burnup
title: "2.5.11 Sprint Burnup"
sidebar_label: "2.5.11 Sprint Burnup"
sidebar_position: 5.11
guide_version: "8.1"
---

<!-- Draft written before the captures: what is specific to the chart (choice of the sprint, unit, curves, additions and removals, settings, tooltip, list columns, export, Alice’s report) is to be adjusted on the EN capture. -->

## What this chart is for {#a-quoi-sert-ce-graphique}

The Sprint Burnup shows, day after day, the work finished in a sprint and compares it with the work planned. It answers two questions: is the sprint moving fast enough to finish on time, and has its scope changed along the way?

Its value is that it separates these two questions. The Sprint Burndown only shows the remaining work: when it stalls, you cannot tell whether the team has stopped progressing or work has been added. The Sprint Burnup distinguishes what is finished from what is to be done.

The Velocity chart compares sprints with one another; the Sprint Burnup looks inside a single sprint. The [Throughput Run](./graphique-suivi-debit.md) counts the issues finished per period, regardless of what was planned. The [Aging](./graphique-vieillissement.md) chart points out the issues in progress to unblock: it is the natural complement when the sprint falls behind.

## Who it is for {#pour-qui}

- **Team**: see at the Daily whether the sprint goal is still within reach, and adapt while there is still time.
- **Scrum Master, agile coach**: spot the additions during the sprint and the rushed sprint ends, and discuss them in the retrospective.
- **Product Owner**: see the effect of an addition on the sprint, and decide what should come out of it.

## How to get there {#comment-y-acceder}

Product header › Charts › Sprint Burnup.

## What you see {#ce-que-vous-voyez}

<!-- Figure 72: the chart, to be made from the capture. -->

| Element | What it shows |
| --- | --- |
| The chart <!-- axes, unit, curves, references and legend to be read on the capture; one part per chart if there are several --> | The days of the sprint and the progress of the work. |
| The Filters panel | On the left: the settings of the chart, then the issue filters. The ‹ arrow collapses the panel. <!-- choice of the sprint and settings to be read --> |

## What you can do {#ce-que-vous-pouvez-faire}

The actions common to all charts (filter, show the table, ask Alice for an analysis) are described in [2.5 The charts](./produit-graphiques.md). The list of issues and the detailed view of an issue work as in the [Throughput Run](./graphique-suivi-debit.md#ce-que-vous-pouvez-faire). Specific to this chart:

<!-- To be read on the capture: choice of the sprint, unit, filters, tooltip, list of issues and its columns, multiple selection, zoom, export, full screen. -->

- **Choose the sprint**: the chart covers one sprint at a time. <!-- to confirm -->
- **See the detail of an issue**: click an issue in the list. The Open the issue in Jira button opens it in Jira. <!-- to confirm -->

<!-- Figures: selected issues, detailed view of an issue. -->

## How to read it {#comment-le-lire}

<!-- Adapt to the curves actually shown. -->

Read the chart in three steps:

1. **The scope**: has it moved since the start of the sprint? A rise means work was added, a drop means work was removed.
2. **The finished work**: does it rise steadily? A long plateau followed by a sharp rise means issues finished all together, so a risk discovered late.
3. **The gap between the two**: this is what remains to be done. Compare it with the number of days left: the gap must close before the end of the sprint.

A plateau at the start of the sprint is normal: the first issues have just been started. It becomes a signal if it lasts until the middle of the sprint.

The chart says whether the sprint is progressing, not whether it reaches its goal: a team can finish many issues and miss the one that matters. Read it with the sprint goal in mind, not as a grade given to the team.

## Use cases {#cas-dusage}

| Situation | What the chart shows | What you conclude |
| --- | --- | --- |
| Halfway through the sprint, the team wonders whether it will finish on time. | The finished work is far from the scope, and the gap is not closing. | Focus on the sprint goal and review the rest with the Product Owner right now. |
| The team has delivered a lot, but the sprint is not finished. | The finished work rises steadily, and so does the scope. | The pace is not the problem: the additions are. For each addition, decide what comes out. |
| Almost nothing is finished before the last days. | A long plateau, then a sudden rise. | Too many issues in parallel, or issues that are too large: start fewer of them, split them. |
| The scope is reached before the end. | The finished work meets the scope several days early. | Take the next issue from the backlog, or help prepare what comes next. |
| You are preparing the retrospective. | The days when the scope moved and those when nothing was finished. | Start from these dates: what happened that day? |

## Signals to watch {#signaux-a-surveiller}

| Signal | What it may indicate |
| --- | --- |
| A scope that rises during the sprint | Emergencies, insufficient preparation or a commitment that is not protected. |
| A scope that drops at the end of the sprint | Issues removed to “finish” the sprint: the work is postponed, not finished. |
| A long plateau of the finished work | Blockers, issues that are too large or too much work in progress. |
| A sharp rise on the last day | Validations done in one batch, or statuses updated late in Jira. |
| The same final gap from one sprint to the next | A commitment regularly above what the team can finish. |

## Alice’s analysis {#lanalyse-dalice}

<!-- Parts of the report, possible note, example and figure to be read on the capture. -->

On this chart, Alice analyzes the progress of the sprint. The report can be downloaded as HTML or PDF.

**How to use it.** Compare her findings with the [Signals to watch](#signaux-a-surveiller) table, then open the issues concerned to discuss them with the team.

## Good to know {#bon-a-savoir}

<!-- To complete: unit, issues without an estimate, additions and removals, Table mode, non-working days, current or finished sprint. -->

- An issue only counts as finished when it really is: “almost done” work does not appear.
- The values proposed when the chart opens come from the default settings of the product: see [2.9 Product settings — Default Settings](./produit-reglages.md#reglages-par-defaut).

## See also {#voir-aussi}

[2.5 The charts](./produit-graphiques.md) · [2.5.1 Throughput Run](./graphique-suivi-debit.md) · [2.5.10 Aging](./graphique-vieillissement.md) · [2.4 The dashboards](./produit-tableaux-de-bord.md) — Scrum Predict. card · [2.6 The issues list](./produit-liste-tickets.md) · [2.9 Product settings — Default Settings](./produit-reglages.md#reglages-par-defaut)
