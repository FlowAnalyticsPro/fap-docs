---
id: graphique-sprint-burndown
slug: /graphique-sprint-burndown
title: "2.5.12 Sprint Burndown"
sidebar_label: "2.5.12 Sprint Burndown"
sidebar_position: 5.12
guide_version: "8.1"
---

<!-- Draft written before the captures: what is specific to the chart (curves, ideal line, sprint, unit, filters, hover, lists, export, Alice) is to be adjusted on the EN capture. -->

## What this chart is for {#a-quoi-sert-ce-graphique}

The Sprint Burndown shows, day after day, the work that remains to be done in a sprint. It answers one question: at this pace, will everything be finished on the last day?

Its strength is its simplicity: everything fits in one curve that must go down to zero. That is also its limit: when it stalls or goes back up, it does not say whether the team has stopped progressing or work has been added. The [Sprint Burnup](./graphique-sprint-burnup.md) answers that question, because it draws the scope and the finished work as two separate curves.

The Velocity chart compares sprints with one another; the Sprint Burndown looks inside a single sprint. The [Throughput Run](./graphique-suivi-debit.md) counts the issues finished per period, regardless of what remains to be done. The [Aging](./graphique-vieillissement.md) chart points out the issues in progress to unblock: it is the natural complement when the curve no longer goes down.

## Who it is for {#pour-qui}

- **Team**: see at the Daily what remains to be done and the time left to do it.
- **Scrum Master, agile coach**: spot early a sprint that no longer progresses, and discuss it with the team before the end.
- **Product Owner**: know whether all the planned work will fit in the sprint, and decide in time what can come out of it.

## How to get there {#comment-y-acceder}

Product header › Charts › Sprint Burndown.

## What you see {#ce-que-vous-voyez}

<!-- Figure 76: the chart, to be built from the capture. -->

| Element | What it shows |
| --- | --- |
| The chart <!-- curves, names, axes and markers to be taken from the capture --> | The days of the sprint and the remaining work. |
| The Filters panel | On the left: the settings of the chart, then the issue filters. The ‹ arrow collapses the panel. <!-- to be checked --> |

## What you can do {#ce-que-vous-pouvez-faire}

The actions common to all charts (filter, show the table, see the detail of an issue) are described in [2.5 The charts](./produit-graphiques.md). The list of issues and the detailed view of an issue work as in the [Throughput Run](./graphique-suivi-debit.md#ce-que-vous-pouvez-faire). Specific to this chart:

<!-- To be taken from the capture: sprint, unit, period, filters, hover, content of the lists per curve, multiple selection, zoom, export, full screen, Table mode. -->

- **Choose the sprint**: the chart covers one sprint at a time. <!-- to be confirmed -->

<!-- Figures 77 to 79: another unit, selected issues, detailed view of an issue. -->

## How to read it {#comment-le-lire}

<!-- Adapt to the curves really shown; worked example from figure 76; recompute the ideal line. -->

Read the chart in four steps:

1. **The slope**: does the remaining work go down steadily? A long plateau followed by a sharp drop means issues finished all together, so a risk discovered late.
2. **The position relative to the ideal**: above the line, the sprint is behind a steady pace; below it, it is ahead. It is the opposite of the Sprint Burnup.
3. **The rises**: when the curve goes back up, work was added or reopened. Open the [Sprint Burnup](./graphique-sprint-burnup.md) to see how much the scope has moved.
4. **The height of the last point**: this is what remains to be done. Compare it with the number of days left: the curve must reach zero at the end of the sprint.

A plateau at the start of the sprint is normal: the first issues have just been started. It becomes a signal if it lasts until the middle of the sprint.

A curve that goes down does not prove on its own that the team is progressing: removing work from the sprint also brings it down. And reaching zero does not prove that the sprint goal is reached. Read the chart with that goal in mind, not as a grade given to the team.

## Use cases {#cas-dusage}

| Situation | What the chart shows | What you conclude |
| --- | --- | --- |
| Halfway through the sprint, the team wonders whether it will finish on time. | The remaining work is well above the ideal line, and the gap is widening. | Focus on the sprint goal and review the rest with the Product Owner right now. |
| The team finishes issues, but the curve does not go down. | A plateau, although issues are being finished. | The additions offset the finished work: check it on the Sprint Burnup, then decide what comes out. |
| Almost nothing is finished before the last days. | A long plateau, then a sudden drop. | Too many issues in parallel, or issues that are too large: start fewer of them, split them. |
| Everything is finished before the end. | The remaining work reaches zero several days early. | Take the next issue from the backlog, or help prepare what comes next. |
| The sprint ends with work remaining. | The curve stops above zero. | Decide issue by issue: carry it over to the next sprint, split it or drop it. |

## Signals to watch {#signaux-a-surveiller}

| Signal | What it may indicate |
| --- | --- |
| Remaining work that goes back up | Additions during the sprint, reopened issues or an estimate revised upwards. |
| A long plateau | Blockers, issues that are too large, too much work in progress, or additions that offset the finished work. |
| A sudden drop at the end of the sprint | Validations done in one batch, statuses updated late in Jira, or issues removed from the sprint. |
| A curve below the ideal line from the first days | A cautious commitment, or small issues done first. |
| A curve ahead in issues, but behind in story points | The small issues go first; the large ones remain to be done. |
| The same remaining work from one sprint to the next | A commitment regularly above what the team can finish. |

## Alice’s analysis {#lanalyse-dalice}

<!-- Same treatment as the Sprint Burnup, to be kept only if the capture shows that the button is absent. -->

This chart does not offer an analysis by Alice: it has no Analyze with Alice button. For help with a sprint that is behind, ask her for the analysis of the [Aging](./graphique-vieillissement.md#lanalyse-dalice) chart: it points out the issues in progress to unblock or to finish first. Compare it with the [Signals to watch](#signaux-a-surveiller) table, then discuss it with the team.

## Good to know {#bon-a-savoir}

<!-- To be checked: days counted by the ideal line, columns of the Table mode. -->

- An issue only leaves the remaining work once it is finished: “almost done” work still counts in full. <!-- to be confirmed -->
- In story points, the large issues weigh more; in number of issues, they all count the same. The two readings can differ: compare them before concluding.
- The values proposed when the chart opens come from the default settings of the product: see [2.9 Product settings — Default Settings](./produit-reglages.md#reglages-par-defaut).

## See also {#voir-aussi}

[2.5 The charts](./produit-graphiques.md) · [2.5.11 Sprint Burnup](./graphique-sprint-burnup.md) · [2.5.1 Throughput Run](./graphique-suivi-debit.md) · [2.5.10 Aging](./graphique-vieillissement.md) · [2.4 The dashboards](./produit-tableaux-de-bord.md) — Scrum Predict. card · [2.6 The issues list](./produit-liste-tickets.md) · [2.9 Product settings — Default Settings](./produit-reglages.md#reglages-par-defaut)
