---
id: graphique-sprint-burndown
slug: /graphique-sprint-burndown
title: "2.5.12 Sprint Burndown"
sidebar_label: "2.5.12 Sprint Burndown"
sidebar_position: 5.12
guide_version: "8.1"
video: Td68CidJ87g
---

## What this chart is for {#a-quoi-sert-ce-graphique}

The Sprint Burndown shows, day after day, the work that remains to be done in a sprint and compares it with an ideal pace. It answers one question: at this pace, will everything be finished on the last day?

It presents the same data as the [Sprint Burnup](./graphique-sprint-burnup.md), the other way round. The Sprint Burndown draws the remaining work: the curve must go down to zero, and you read directly what is left to do. The Sprint Burnup draws the finished work: the curve must rise to the scope, and you read directly what the team has already finished. Both show the scope of the sprint, with the Backlog curve.

The [Velocity](./graphique-velocite.md) chart compares sprints with one another; the Sprint Burndown looks inside a single sprint. The [Throughput Run](./graphique-suivi-debit.md) counts the issues finished per period, regardless of what remains to be done. The [Aging](./graphique-vieillissement.md) chart points out the issues in progress to unblock: it is the natural complement when the remaining work no longer goes down.

## Who it is for {#pour-qui}

- **Team**: see at the Daily what remains to be done and the time left to do it.
- **Scrum Master, agile coach**: spot early a sprint that no longer progresses, and discuss it with the team before the end.
- **Product Owner**: know whether all the planned work will fit in the sprint, and decide in time what should come out of it.

## How to get there {#comment-y-acceder}

Product header › Charts › Sprint Burndown.

## What you see {#ce-que-vous-voyez}

<figure>

![The Sprint Burndown of a current sprint, with the detail of a point of the Backlog curve](/img/fiches/graphique-sprint-burndown/en/figure-76.png)

<figcaption>Figure 76 – The Sprint Burndown</figcaption>
</figure>

| Element | What it shows |
| --- | --- |
| The Have To Do curve | The work of the sprint that is not finished, day by day. For a current sprint, it stops at today. |
| The Ideal Have To Do line | A reference: the work that would remain if the sprint moved at the same pace every day and finished everything on time. It reaches zero on the last day. |
| The Backlog curve | The scope of the sprint: all the work it contains, finished or not. It rises when work is added and drops when work is removed. |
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
- **List the issues of a point**: click it. The list opens on the right. On the Have To Do curve, it gives the issues that are not finished on that day; on the Backlog curve, all the issues of the sprint. The column marked “chart” holds the unit of the chart: its total is the value of the point.
- **List the issues of several points**: turn on Multiple selection, or use Shift + click. The list shows the number of points selected and groups the issues by point.
- **Zoom in on part of the sprint**: move the handles of the navigation bar, or select an area of the chart with the mouse. The − button returns to the full view.
- **Export the chart**: the … button exports it as an image (PNG, JPG, SVG or PDF) or as data (JSON, CSV, XLSX, HTML or PDF), or prints it (Print); the icon next to it shows it in full screen.

<figure>

![The same sprint measured in number of issues, with the Reset Filters and Apply buttons](/img/fiches/graphique-sprint-burndown/en/figure-77.png)

<figcaption>Figure 77 – The same sprint, in number of issues</figcaption>
</figure>

<figure>

![Three points selected on the Have To Do curve, with their issues listed on the right](/img/fiches/graphique-sprint-burndown/en/figure-78.png)

<figcaption>Figure 78 – The issues of several selected points</figcaption>
</figure>

<figure>

![The detailed view of an issue that remains to be done, with its aging, its flagged time and its workflow](/img/fiches/graphique-sprint-burndown/en/figure-79.png)

<figcaption>Figure 79 – The detailed view of an issue</figcaption>
</figure>

## How to read it {#comment-le-lire}

Read the chart in four steps:

1. **The last point**: the height of the Have To Do curve is what remains. Compare it with the number of days left: the curve must reach zero at the end of the sprint.
2. **The position relative to the ideal**: above the line, the sprint is behind a steady pace; below it, it is ahead. It is the opposite of the Sprint Burnup.
3. **The slope**: does the remaining work go down steadily? A long plateau followed by a sharp drop means issues finished all together, so a risk discovered late.
4. **The rises**: look at the Backlog curve. If it rises by the same amount, work was added. If it does not move, or moves less, work counted as finished no longer is.

Take figure 76: on December 24, 208 story points remain out of 267, whereas the ideal line expects 128.9. The remaining work went down from 250 to 200 between December 14 and 18, then rose to 208 on December 21 and has not moved since. On that day, the scope gained 5 points and the remaining work 8: 5 come from additions, and 3 were counted as finished the day before. But most of the delay comes from the plateau: that is what to talk about.

The ideal line is a reference, not a target: no sprint follows it exactly. A plateau at the start of the sprint is normal: the first issues have just been started. It becomes a signal if it lasts until the middle of the sprint.

A curve that goes down does not prove on its own that the team is progressing: removing work from the sprint also brings it down. And reaching zero does not prove that the sprint goal is reached. Read the chart with that goal in mind, not as a grade given to the team.

## Use cases {#cas-dusage}

| Situation | What the chart shows | What you conclude |
| --- | --- | --- |
| Halfway through the sprint, the team wonders whether it will finish on time. | The remaining work is well above the ideal line, and the gap is widening. | Focus on the sprint goal and review the rest with the Product Owner right now. |
| The team finishes issues, but the remaining work does not go down. | A plateau of the remaining work, while the Backlog curve rises. | The additions offset the finished work. For each addition, decide what comes out. |
| Almost nothing is finished before the last days. | A long plateau, then a sudden drop. | Too many issues in parallel, or issues that are too large: start fewer of them, split them. |
| Everything is finished before the end. | The remaining work reaches zero several days early. | Take the next issue from the backlog, or help prepare what comes next. |
| The sprint ends with work remaining. | The Have To Do curve stops above zero. | Click the last point, then decide issue by issue: carry it over to the next sprint, split it or drop it. |

## Signals to watch {#signaux-a-surveiller}

| Signal | What it may indicate |
| --- | --- |
| Remaining work that rises with the scope | Additions during the sprint: emergencies, insufficient preparation or a commitment that is not protected. |
| Remaining work that rises without the scope | Reopened issues: a validation done too fast or a defect discovered afterwards. |
| A long plateau | Blockers, issues that are too large or too much work in progress. |
| A sudden drop at the end of the sprint | Validations done in one batch, or statuses updated late in Jira. |
| A drop at the same time as the scope | Issues removed to “finish” the sprint: the work is postponed, not finished. |
| A curve ahead in issues, but behind in story points | The small issues go first; the large ones remain to be done. |
| The same remaining work from one sprint to the next | A commitment regularly above what the team can finish. |

## Alice’s analysis {#lanalyse-dalice}

This chart does not offer an analysis by Alice: it has no Analyze with Alice button. For help with a sprint that is behind, ask her for the analysis of the [Aging](./graphique-vieillissement.md#lanalyse-dalice) chart: it points out the issues in progress to unblock or to finish first. Compare it with the [Signals to watch](#signaux-a-surveiller) table, then discuss it with the team.

## Good to know {#bon-a-savoir}

- An issue only leaves the remaining work once it is finished, or removed from the sprint: “almost done” work still counts in full.
- The ideal line counts every day of the sprint, weekends included. A slight delay on Monday is therefore not necessarily a signal.
- Each day, it is calculated on the scope at that time: an addition raises it for the days that follow.
- In story points, the large issues weigh more; in number of issues, they all count the same. The two readings can contradict each other: on December 18, the sprint of figures 76 and 77 is ahead in issues (35 remaining, 36 expected) and behind in story points (200 against 180.69).
- In Table mode, each column is a day of the sprint, with the sprint backlog, the remaining work and the ideal remaining work.
- The values proposed when the chart opens come from the default settings of the product: see [2.9 Product settings — Default Settings](./produit-reglages.md#reglages-par-defaut).

## See also {#voir-aussi}

[2.5 The charts](./produit-graphiques.md) · [2.5.11 Sprint Burnup](./graphique-sprint-burnup.md) · [2.5.13 Velocity](./graphique-velocite.md) · [2.5.1 Throughput Run](./graphique-suivi-debit.md) · [2.5.10 Aging](./graphique-vieillissement.md) · [2.4 The dashboards](./produit-tableaux-de-bord.md) — Scrum Predict. card · [2.6 The issues list](./produit-liste-tickets.md) · [2.9 Product settings — Default Settings](./produit-reglages.md#reglages-par-defaut)
