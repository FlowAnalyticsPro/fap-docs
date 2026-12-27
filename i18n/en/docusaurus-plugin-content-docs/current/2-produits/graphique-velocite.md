---
id: graphique-velocite
slug: /graphique-velocite
title: "2.5.13 Velocity"
sidebar_label: "2.5.13 Velocity"
sidebar_position: 5.13
guide_version: "8.1"
---

## What this chart is for {#a-quoi-sert-ce-graphique}

The Velocity chart compares, sprint after sprint, the work committed at the start of the sprint with the work finished at the end. It answers two questions: how much work does the team usually finish in a sprint, and does it finish what it plans?

It helps prepare the next sprint: the velocity of the last sprints gives a basis for deciding how much the team can take on.

The Velocity chart compares sprints with one another; the [Sprint Burnup](./graphique-sprint-burnup.md) and the [Sprint Burndown](./graphique-sprint-burndown.md) look inside a single sprint. When a sprint differs from the others, open them to see what happened, day after day. The [Throughput Run](./graphique-suivi-debit.md) counts the issues finished per period, regardless of the sprints and of what was planned.

## Who it is for {#pour-qui}

- **Team**: decide at Sprint Planning on a realistic amount of work, based on what it has really finished.
- **Scrum Master, agile coach**: spot a commitment that is regularly too high or an unstable velocity, and discuss it in the retrospective.
- **Product Owner**: estimate how many sprints a part of the backlog requires, with a range rather than a single figure.

## How to get there {#comment-y-acceder}

Product header › Charts › Velocity.

## What you see {#ce-que-vous-voyez}

| Element | What it shows |
| --- | --- |
| The commitment | The work planned at the start of the sprint. |
| The velocity | The work finished at the end of the sprint. |
| The average | The average velocity of the sprints shown, up to the sprint concerned. |
| The axes | The sprints, from the oldest to the most recent (horizontal axis), and the work, in the chosen unit (vertical axis). |
| The Filters panel | On the left: the settings of the chart, then the issue filters. The ‹ arrow collapses the panel. |

## What you can do {#ce-que-vous-pouvez-faire}

The actions common to all charts (filter, show the table, see the detail of an issue) are described in [2.5 The charts](./produit-graphiques.md). The list of issues and the detailed view of an issue work as in the [Throughput Run](./graphique-suivi-debit.md#ce-que-vous-pouvez-faire). Specific to this chart:

- **Choose the sprints** to compare.
- **Choose the unit**: measure the work in Story Points, in number of Issues, or with another field of your issues.

## How to read it {#comment-le-lire}

Read the chart in four steps:

1. **The velocity, sprint after sprint**: is it stable, rising, falling? Look at all the sprints, not only the last one.
2. **The spread**: the gap between the weakest and the strongest sprint. The larger it is, the less the average helps you plan.
3. **The gap between commitment and velocity**: if it keeps going the same way, it is the way of planning that needs a review, not one sprint in particular.
4. **The average**: an order of magnitude for the next sprint, to be adjusted for absences and public holidays.

The current sprint is not over: its velocity will still rise. Do not compare it with the others.

Velocity is specific to one team: its story points are not worth the same as those of another team. It is used to plan, not to compare teams or to set a target. A team that is asked to raise its velocity often ends up raising its estimates.

## Use cases {#cas-dusage}

| Situation | What the chart shows | What you conclude |
| --- | --- | --- |
| The team prepares the next sprint. | A similar velocity from one sprint to the next. | Commit to around the average, taking absences into account. |
| The team never finishes what it plans. | A commitment above the velocity in every sprint. | Start from past velocity rather than from the wish to take everything, and keep a margin for the unexpected. |
| The Product Owner wants to know when a part of the backlog will be finished. | Weak sprints and strong sprints. | Work out two scenarios, with the low velocity and the high velocity, then confirm with [the forecast](./produit-prevision.md). |
| One sprint is far below the others. | A single dip, then a return to the usual level. | Look for the cause in that sprint with the Sprint Burnup, without changing the way of planning. |
| The team has changed members. | A velocity that moves to another level and stays there. | Keep only the sprints after the change to plan what comes next. |

## Signals to watch {#signaux-a-surveiller}

| Signal | What it may indicate |
| --- | --- |
| A commitment always above the velocity | Optimistic planning, unexpected work not counted or work carried over from sprint to sprint. |
| A velocity always above the commitment | A commitment that is too cautious, or a lot of work added during the sprint. |
| A velocity that goes up and down | Issues that are too large, finished just before or just after the end of the sprint. |
| A velocity that falls several sprints in a row | Blockers, technical debt, interruptions or a smaller team. |
| A velocity that rises in story points, but not in issues | Estimates that go up, rather than more work finished. |
| A commitment that varies a lot from one sprint to the next | Sprints prepared without looking at the previous ones. |

## Alice’s analysis {#lanalyse-dalice}

This chart does not offer an analysis by Alice: it has no Analyze with Alice button. For help with a velocity that falls, ask her for the analysis of the [Aging](./graphique-vieillissement.md#lanalyse-dalice) chart: it points out the issues in progress to unblock or to finish first. Compare it with the [Signals to watch](#signaux-a-surveiller) table, then discuss it with the team.

## Good to know {#bon-a-savoir}

- An issue only counts in the velocity once it is finished: “almost done” work counts for zero in that sprint.
- In story points, the large issues weigh more; in number of issues, they all count the same. Compare the two readings before you conclude.
- The values proposed when the chart opens come from the default settings of the product: see [2.9 Product settings — Default Settings](./produit-reglages.md#reglages-par-defaut).

## See also {#voir-aussi}

[2.5 The charts](./produit-graphiques.md) · [2.5.11 Sprint Burnup](./graphique-sprint-burnup.md) · [2.5.12 Sprint Burndown](./graphique-sprint-burndown.md) · [2.5.1 Throughput Run](./graphique-suivi-debit.md) · [2.4 The dashboards](./produit-tableaux-de-bord.md) — Scrum Predict. card · [2.7 The forecast](./produit-prevision.md) · [2.9 Product settings — Default Settings](./produit-reglages.md#reglages-par-defaut)
