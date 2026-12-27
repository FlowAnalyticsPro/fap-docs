---
id: graphique-sprint-burnup
slug: /graphique-sprint-burnup
title: "2.5.11 Sprint Burnup"
sidebar_label: "2.5.11 Sprint Burnup"
sidebar_position: 5.11
guide_version: "8.1"
video: bn4J6r4ldtY
---

## What this chart is for {#a-quoi-sert-ce-graphique}

The Sprint Burnup shows, day after day, the work finished in a sprint and compares it with the work planned. It answers two questions: is the sprint moving fast enough to finish on time, and has its scope changed along the way?

Its value is that it separates these two questions: it draws the scope and the finished work as two separate curves. The [Sprint Burndown](./graphique-sprint-burndown.md) presents the same data the other way round: it draws the work that remains to be done, and the curve must go down to zero.

The [Velocity](./graphique-velocite.md) chart compares sprints with one another; the Sprint Burnup looks inside a single sprint. The [Throughput Run](./graphique-suivi-debit.md) counts the issues finished per period, regardless of what was planned. The [Aging](./graphique-vieillissement.md) chart points out the issues in progress to unblock: it is the natural complement when the sprint falls behind.

## Who it is for {#pour-qui}

- **Team**: see at the Daily whether the sprint goal is still within reach, and adapt while there is still time.
- **Scrum Master, agile coach**: spot the additions during the sprint and the rushed sprint ends, and discuss them in the retrospective.
- **Product Owner**: see the effect of an addition on the sprint, and decide what should come out of it.

## How to get there {#comment-y-acceder}

Product header › Charts › Sprint Burnup.

## What you see {#ce-que-vous-voyez}

<figure>

![The Sprint Burnup of a current sprint, with the detail of a point of the Backlog curve](/img/fiches/graphique-sprint-burnup/en/figure-72.png)

<figcaption>Figure 72 – The Sprint Burnup</figcaption>
</figure>

| Element | What it shows |
| --- | --- |
| The Backlog curve | The scope of the sprint, day by day: all the work it contains. It rises when work is added and drops when work is removed. |
| The Ideal Done line | A reference: the work that would be finished if the sprint moved at the same pace every day and finished everything on time. It meets the Backlog curve on the last day. |
| The Done curve | The work really finished. For a current sprint, it stops at today. |
| The axes | The days of the sprint (horizontal axis) and the work, in the chosen unit (vertical axis). |
| The navigation bar | Above the chart, an overview of the whole sprint, with two handles to zoom in. |
| Multiple selection | Above the chart, the switch that lets you list the issues of several points at once. |
| The Filters panel | On the left: Sprint, Unit (field) and Period, then the issue filters. The ‹ arrow collapses the panel. |

## What you can do {#ce-que-vous-pouvez-faire}

The actions common to all charts (filter, show the table, see the detail of an issue) are described in [2.5 The charts](./produit-graphiques.md). The list of issues and the detailed view of an issue work as in the [Throughput Run](./graphique-suivi-debit.md#ce-que-vous-pouvez-faire). Specific to this chart:

- **Choose the sprint**: in Sprint, take the current sprint or a previous one. Period shows its dates; it cannot be changed.
- **Choose the unit**: in Unit (field), measure the work in Story Points, in number of Issues, or with another field of your issues.
- **Filter the issues**: type, priority, resolution, feature, version, component, label and story points, then Apply. Reset Filters brings back the default values.
- **Read the detail of a point**: hover over it to see its curve, its value and its date.
- **List the issues of a point**: click it. The list opens on the right. On the Backlog curve, it gives all the issues of the sprint on that day; on the Done curve, only the finished ones. The column marked “chart” holds the unit of the chart: its total is the value of the point.
- **List the issues of several points**: turn on Multiple selection, or use Shift + click. The list shows the number of points selected and groups the issues by point.
- **Zoom in on part of the sprint**: move the handles of the navigation bar, or select an area of the chart with the mouse. The − button returns to the full view.
- **Export the chart**: the … button exports it as an image (PNG, JPG, SVG or PDF) or as data (JSON, CSV, XLSX, HTML or PDF), or prints it (Print); the icon next to it shows it in full screen.

<figure>

![The same sprint measured in number of issues, with the Reset Filters and Apply buttons](/img/fiches/graphique-sprint-burnup/en/figure-73.png)

<figcaption>Figure 73 – The same sprint, in number of issues</figcaption>
</figure>

<figure>

![The issues of three points selected on the Done curve, grouped by point](/img/fiches/graphique-sprint-burnup/en/figure-74.png)

<figcaption>Figure 74 – The issues of several selected points</figcaption>
</figure>

<figure>

![The detailed view of a finished issue, with the tooltip of the Open the issue in Jira button](/img/fiches/graphique-sprint-burnup/en/figure-75.png)

<figcaption>Figure 75 – The detailed view of an issue</figcaption>
</figure>

## How to read it {#comment-le-lire}

Read the chart in four steps:

1. **The scope**: has the Backlog curve moved since the start of the sprint? A rise means work was added, a drop means work was removed.
2. **The finished work**: does the Done curve rise steadily? A long plateau followed by a sharp rise means issues finished all together, so a risk discovered late.
3. **The position relative to the ideal**: below the line, the sprint is behind a steady pace; above it, it is ahead.
4. **The gap between Backlog and Done**: this is what remains to be done. Compare it with the number of days left: the gap must close before the end of the sprint.

Take figure 72: on December 26, 59 story points are finished out of 267, whereas the ideal line expects 156.52. The scope has gone from 250 to 267 since the start of the sprint, and the Done curve has not risen for a week. So the delay does not come from the additions, but from the finished work coming to a halt: that is what to talk about.

The ideal line is a reference, not a target: no sprint follows it exactly. A plateau at the start of the sprint is normal: the first issues have just been started. It becomes a signal if it lasts until the middle of the sprint.

The chart says whether the sprint is progressing, not whether it reaches its goal: a team can finish many issues and miss the one that matters. Read it with the sprint goal in mind, not as a grade given to the team.

## Use cases {#cas-dusage}

| Situation | What the chart shows | What you conclude |
| --- | --- | --- |
| Halfway through the sprint, the team wonders whether it will finish on time. | The Done curve is well below the ideal line, and the gap is widening. | Focus on the sprint goal and review the rest with the Product Owner right now. |
| The team has delivered a lot, but the sprint is not finished. | The finished work rises steadily, and so does the scope. | The pace is not the problem: the additions are. For each addition, decide what comes out. |
| Almost nothing is finished before the last days. | A long plateau, then a sudden rise. | Too many issues in parallel, or issues that are too large: start fewer of them, split them. |
| The scope is reached before the end. | The finished work meets the scope several days early. | Take the next issue from the backlog, or help prepare what comes next. |
| You are preparing the retrospective. | The days when the scope moved and those when nothing was finished. | Start from these dates: what happened that day? |

## Signals to watch {#signaux-a-surveiller}

| Signal | What it may indicate |
| --- | --- |
| A scope that rises during the sprint | Emergencies, insufficient preparation or a commitment that is not protected. |
| A scope that drops at the end of the sprint | Issues removed to “finish” the sprint: the work is postponed, not finished. |
| Finished work that drops | Issues reopened, or removed from the sprint after being finished. |
| A long plateau of the finished work | Blockers, issues that are too large or too much work in progress. |
| A sharp rise on the last day | Validations done in one batch, or statuses updated late in Jira. |
| A curve ahead in issues, but behind in story points | The small issues go first; the large ones remain to be done. |
| The same final gap from one sprint to the next | A commitment regularly above what the team can finish. |

## Alice’s analysis {#lanalyse-dalice}

This chart does not offer an analysis by Alice: it has no Analyze with Alice button. For help with a sprint that is behind, ask her for the analysis of the [Aging](./graphique-vieillissement.md#lanalyse-dalice) chart: it points out the issues in progress to unblock or to finish first. Compare it with the [Signals to watch](#signaux-a-surveiller) table, then discuss it with the team.

## Good to know {#bon-a-savoir}

- An issue only counts once it is finished: “almost done” work does not appear.
- The ideal line counts every day of the sprint, weekends included. A slight delay on Monday is therefore not necessarily a signal.
- Each day, it is calculated on the scope at that time: it therefore rises faster when work is added.
- In story points, the large issues weigh more; in number of issues, they all count the same. The two readings can differ: compare them before concluding.
- In Table mode, each column is a day of the sprint, with the sprint backlog, the finished work and the ideal finished work.
- The values proposed when the chart opens come from the default settings of the product: see [2.9 Product settings — Default Settings](./produit-reglages.md#reglages-par-defaut).

## See also {#voir-aussi}

[2.5 The charts](./produit-graphiques.md) · [2.5.12 Sprint Burndown](./graphique-sprint-burndown.md) · [2.5.13 Velocity](./graphique-velocite.md) · [2.5.1 Throughput Run](./graphique-suivi-debit.md) · [2.5.10 Aging](./graphique-vieillissement.md) · [2.4 The dashboards](./produit-tableaux-de-bord.md) — Scrum Predict. card · [2.6 The issues list](./produit-liste-tickets.md) · [2.9 Product settings — Default Settings](./produit-reglages.md#reglages-par-defaut)
