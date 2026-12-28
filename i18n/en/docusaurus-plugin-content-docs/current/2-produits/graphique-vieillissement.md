---
id: graphique-vieillissement
slug: /graphique-vieillissement
title: "2.5.10 Aging"
sidebar_label: "2.5.10 Aging"
sidebar_position: 5.10
guide_version: "8.1"
video: tGlc0PHiGvY
---

## What this chart is for {#a-quoi-sert-ce-graphique}

The Aging chart shows the age of the issues still in progress, step by step, and compares it with the age finished issues had at the same place in the flow. It answers a simple question: which issues should be unblocked or finished first?

The other flow charts look at the past: the [Flow Time Scatterplot](./graphique-nuage-points-temps-flux.md), the [Flow Time Breakdown](./graphique-flux-par-etape.md) and the [Flow Efficiency](./graphique-flux-efficience.md) chart only count finished issues. An issue that drags on appears there only at the end, when it is too late to act. The Aging chart shows it while there is still time. The [Cumulative Flow](./graphique-flux-cumule.md) chart, for its part, follows the amount of work in each step over time, without giving the age of each issue.

## Who it is for {#pour-qui}

- **Team, Scrum Master, agile coach**: spot every day, at the Daily, the issues that are aging and decide who helps finish them.
- **Product Owner, delivery manager**: see the issues that exceed the usual time, and give notice before the due date.
- **Manager**: spot the blockers and bottlenecks that need their help.

## How to get there {#comment-y-acceder}

Product header › Charts › Aging.

## What you see {#ce-que-vous-voyez}

<figure>

![The Aging chart, with the detail of a point located between the 50th and the 75th percentile of its step](/img/fiches/graphique-vieillissement/en/figure-66.png)

<figcaption>Figure 66 – The Aging chart</figcaption>
</figure>

| Element | What it shows |
| --- | --- |
| The columns | One column per step, in the order of the flow (horizontal axis). Above it, “Issues: n” gives the number of issues in progress in the step. |
| The points | The issues in progress, placed at their age in days (vertical axis). The larger the point, the more issues of the same age it groups; its color is that of its zone. |
| The color zones | For each step, six zones from green to red, bounded by the P25, P50, P75, P85 and P98 percentiles of finished issues. They usually rise from one step to the next, since age accumulates. |
| The dotted lines | The flow time percentiles of finished issues, from start to end: 25 %, 50 %, 75 %, 85 %, 98 %. Only the lines within the scale are shown. |
| The As of bar | The date at which the work in progress is shown: at first, the end of the period. |
| The note below the chart | The dates of the finished issues used to compute the zones and the lines. |
| Multiple selection | Above the chart, the switch that lets you list the issues of several points or steps at once. |
| The Filters panel | On the left: Step(s), Blocked, Duration, Hasn’t transitioned since, then the issue filters. The ‹ arrow collapses the panel. |

For how to read percentiles, see the [Flow Time Scatterplot](./graphique-nuage-points-temps-flux.md#comment-le-lire).

## What you can do {#ce-que-vous-pouvez-faire}

The actions common to all charts (filter, show the table, ask Alice for an analysis) are described in [2.5 The charts](./produit-graphiques.md). The issue filters work as in the [Flow Time Histogram](./graphique-histogramme-temps-flux.md#ce-que-vous-pouvez-faire). The list of issues and the detailed view of an issue work as in the [Throughput Run](./graphique-suivi-debit.md#ce-que-vous-pouvez-faire). Specific to this chart:

- **Read the detail of a point**: hover over it to see its step, its age, its number of issues and its zone. Beyond the step’s P85, the tooltip says so. The percentiles of the step under the cursor also appear below the chart.
- **Go back to a past date**: drag the slider of the As of bar, then release it. The chart shows the work in progress on that day, with zones computed on the issues finished up to that date; the Historical view tag is a reminder of it. End of period returns to the latest date.
- **Choose the steps**: in Step(s), remove a step or add one, including a To Do step. All and None select or clear the list.
- **Isolate the blocked issues**: in Blocked, choose All, Yes or No.
- **Measure the time in the step**: the Duration switch goes from Sum (all the time spent in progress) to Step (only the time spent in the current step). You then see where the issues are stopped, and no longer how long ago they were started.
- **Spot the issues that do not move**: turn on Hasn’t transitioned since and enter a number of days. Only the issues that have not changed step for that long remain.
- **List the issues of a point or a step**: click a point, or “Issues: n” for the whole step. The list opens on the right. It gives for each issue its aging, with the color of its zone, the time spent in the step and its flagged time; the Columns button chooses the columns shown.
- **List the issues of several points**: turn on Multiple selection, or use Shift + click. The list shows the number of points selected and groups the issues by age and by step.
- **See the detail of an issue**: click an issue in the list. Its detailed view gives its aging, the part spent in the current step, its zone and its path step by step; the arrows move to the previous or next issue, and the Open the issue in Jira button opens it in Jira.
- **Export the chart**: the … button exports it as an image (PNG, JPG, SVG or PDF) or as data (JSON, CSV, XLSX, HTML or PDF), or prints it (Print); the icon next to it shows it full screen.

The settings of the Filters panel take effect with the Apply button; the As of bar acts as soon as you release the slider.

<figure>

![The Aging chart at a past date, with the Historical view tag and the End of period button](/img/fiches/graphique-vieillissement/en/figure-67.png)

<figcaption>Figure 67 – The work in progress at a past date</figcaption>
</figure>

<figure>

![The Aging chart showing only the issues that have not transitioned for 10 days](/img/fiches/graphique-vieillissement/en/figure-68.png)

<figcaption>Figure 68 – The issues that have not moved for 10 days</figcaption>
</figure>

<figure>

![The issues of four selected points, grouped by age and by step, with the detail of a point beyond the 85th percentile of its step](/img/fiches/graphique-vieillissement/en/figure-69.png)

<figcaption>Figure 69 – The issues of several selected points</figcaption>
</figure>

<figure>

![The detailed view of an issue in progress, with its aging, its zone, its path and the tooltip of the Open the issue in Jira button](/img/fiches/graphique-vieillissement/en/figure-70.png)

<figcaption>Figure 70 – The detailed view of an issue in progress</figcaption>
</figure>

## How to read it {#comment-le-lire}

Read the chart from right to left, from the closest to the end to the farthest:

1. **The red points**: start with them. Their age exceeds that of 85 % of the finished issues at the same place. They are exceptions to deal with, not “almost done” issues.
2. **The orange points and the high yellow ones**: they are still within the norm, but close to the limit. This is where help has the most effect: the delay has not built up yet.
3. **The loaded columns**: compare the numbers of issues per step. A step that accumulates many of them is a bottleneck, especially if its points are high.
4. **The time in the step**: set Duration to Step. An old issue that entered the step recently lost its time earlier; an issue stopped here for a long time is the one to unblock now.

Color matters more than height: five days may be normal in the last step and abnormal in the first one.

Age does not say why an issue is still in progress: it may be blocked, too large, waiting for an answer or forgotten. The chart says which issues to talk about; the team says why.

## Use cases {#cas-dusage}

| Situation | What the chart shows | What you conclude |
| --- | --- | --- |
| The Daily goes through people, not through the work. | A few red points near the end of the flow. | Start with them: what does it take to finish them today? |
| The team wants to start a new issue. | One step accumulates issues while the next ones are almost empty. | Finish before starting: help that step and limit the work in progress. |
| An issue has been “almost done” for weeks. | Its point exceeds the step’s P85. | The commitment is already at risk: split it, ask for help or tell the requester. |
| Issues stay in progress while nobody works on them. | With Hasn’t transitioned since, they are the only ones left on screen. | Decide for each one: resume it, move it back to the backlog or close it. |
| You are preparing the retrospective. | The As of bar shows points that were already high several weeks earlier. | The signal was there: find out why it was not dealt with at the time. |

## Signals to watch {#signaux-a-surveiller}

| Signal | What it may indicate |
| --- | --- |
| Points beyond the P85 of their step | A blocker, a dependency or an issue that is too large. |
| One step that concentrates the issues | A bottleneck: a review, validation or test that cannot keep up. |
| Red points from the first steps | Issues started, then left aside. |
| Issues with no transition for a long time | Forgotten issues, or statuses no longer updated in Jira. |
| Points that rise from one week to the next | Issues started faster than they are finished: flow times are about to get worse. |

## Alice’s analysis {#lanalyse-dalice}

On this chart, Alice reviews the work in progress and points out the issues to deal with first. The top of her report recalls the number of issues in progress, the issue types and the filters. If the period of the chart is longer, a note says that the analysis covers at most the last 3 months. The report includes:

- **Synthesis**: the number of issues in progress, the most loaded step, the issues past the limit and the blocked issues.
- **WIP overview**: the issues in waiting steps, the blocked issues and the breakdown by zone. A box explains the SLE, the service level expectation: the time within which the team usually finishes an issue, here the P85.
- **Immediate actions**: the issues to deal with, ranked by severity, with their age, their blocked time and the time left before the SLE, or the fact that it is exceeded.
- **Step analyses**: for each step, active or waiting, its number of issues, its issues at risk and its average and maximum ages, in total and in the step.
- **Identified risks**, with their likelihood and impact, **Retro questions** and **Analysis limits**.

The report can be downloaded as HTML or PDF.

<figure>

![Alice’s analysis of the Aging chart, with the synthesis and the WIP overview](/img/fiches/graphique-vieillissement/en/figure-71.png)

<figcaption>Figure 71 – Alice’s analysis of the Aging chart</figcaption>
</figure>

**Example.** Out of 29 issues in progress, Alice finds a bottleneck in the last step of the flow, which holds 12 of them, or 41.4 %. Eight issues exceed the P75 of 22 days, and six of them have already passed the SLE of 29 days; the oldest is 46 days old. Yet she puts a 19-day-old issue at the top of her actions: it has been blocked for 14 days and will reach the SLE in 10 days if nothing changes. She also warns that two upstream steps hold 13 issues, which could flood the last step if they arrive together. Among her retrospective questions: should the work in progress be limited in that step?

**How to use it.** Start from the immediate actions: open each issue mentioned and decide on the next action and who takes it. Then compare the step analyses with the [Signals to watch](#signaux-a-surveiller) table to see whether these are isolated cases or a bottleneck. The retrospective questions are a good starting point to discuss it with the team.

## Good to know {#bon-a-savoir}

- Only the issues in progress on the chosen date are shown. As soon as an issue is finished, it leaves this chart and joins those of finished issues, such as the [Flow Time Scatterplot](./graphique-nuage-points-temps-flux.md).
- The age of an issue is the time spent in the chosen steps, at first all the steps in progress. The wait before work starts is only counted if you add a To Do step.
- With Duration set to Step, the zones are those of the time spent in each step, but the dotted lines remain those of the whole flow time: rely on the zones in that case.
- The colors of Alice’s report are not those of the chart: she compares all issues with the percentiles of the whole flow time, not with those of their step. An issue can therefore be red on the chart and not yet in her report.
- The zones come from your finished issues: if there are few of them, or if the team has changed the way it works, they are a fragile reference.
- Times are counted in working days, according to the product calendar: see [2.9 Product settings](./produit-reglages.md).
- The values proposed when the chart opens come from the default settings of the product: see [2.9 Product settings — Default Settings](./produit-reglages.md#reglages-par-defaut).
- In Table mode, each row is a step and each column an age in days: the table gives the number of issues. The Chart button returns to the chart.
- The Aging card of the dashboard gives the average age of the issues to do or in progress: see [2.4 The dashboards](./produit-tableaux-de-bord.md). It therefore does not compare directly with this chart.

## See also {#voir-aussi}

[2.5 The charts](./produit-graphiques.md) · [2.5.4 Flow Time Scatterplot](./graphique-nuage-points-temps-flux.md) · [2.5.8 Flow Time Breakdown](./graphique-flux-par-etape.md) · [2.5.9 Flow Efficiency](./graphique-flux-efficience.md) · [2.5.11 Sprint Burnup](./graphique-sprint-burnup.md) · [2.5.12 Sprint Burndown](./graphique-sprint-burndown.md) · [2.5.14 Cumulative Flow](./graphique-flux-cumule.md) · [2.4 The dashboards](./produit-tableaux-de-bord.md) — Aging card · [2.6 The issues list](./produit-liste-tickets.md) · [2.9 Product settings — Default Settings](./produit-reglages.md#reglages-par-defaut)
