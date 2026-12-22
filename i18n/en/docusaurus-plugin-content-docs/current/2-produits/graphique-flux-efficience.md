---
id: graphique-flux-efficience
slug: /graphique-flux-efficience
title: "2.5.9 Flow Efficiency"
sidebar_label: "2.5.9 Flow Efficiency"
sidebar_position: 5.09
guide_version: "8.1"
video: H630Sw3OQ9M
---

## What this chart is for {#a-quoi-sert-ce-graphique}

The Flow Efficiency chart shows how the issues finished over the period are spread by efficiency, that is, the share of their time spent in active work steps rather than waiting. An efficiency of 40 % means that an issue was worked on 40 % of the time and waited for the rest. It answers a simple question: do our lead times come from work or from waiting?

It complements the other flow charts: the [Flow Time Histogram](./graphique-histogramme-temps-flux.md) and the [Flow Time Scatterplot](./graphique-nuage-points-temps-flux.md) show how long the issues take, without saying what this time is made of. The Flow Efficiency chart gives the active share of it. The [Flow Time Breakdown](./graphique-flux-par-etape.md) then shows in which steps the waiting happens. The [Aging](./graphique-vieillissement.md) chart, for its part, covers the issues still in progress.

## Who it is for {#pour-qui}

- **Scrum Master, agile coach**: show your team how much waiting weighs in its lead times, and discuss it in the retrospective.
- **Product Owner, delivery manager**: know whether shorter lead times call for less waiting or for smaller issues.
- **Manager**: act on handoffs, validations and dependencies, then check the effect of these actions.

## How to get there {#comment-y-acceder}

Product header › Charts › Flow Efficiency.

## What you see {#ce-que-vous-voyez}

<figure>

![The Flow Efficiency chart, with the detail of the 0 % column and the 50 % and 75 % of the issues lines](/img/fiches/graphique-flux-efficience/en/figure-61.png)

<figcaption>Figure 61 – The Flow Efficiency chart</figcaption>
</figure>

| Element | What it shows |
| --- | --- |
| The columns | One column per efficiency value, from 0 to 100 % (horizontal axis): its height is the number of finished issues with this efficiency (vertical axis). |
| The colors | The share of each group in the column, according to the Group by setting: at first, the issue types. |
| The 50 % and 75 % of the issues lines | Dashed markers: half, then three quarters of the issues have at most the efficiency of the line. They are displayed on the full view. |
| The legend | The group that matches each color. |
| The navigation bar | Above the chart, an overview of all the efficiency values. |
| Multiple selection | Above the chart, the switch that lists the issues of several columns at once. |
| The Filters panel | On the left: Period, Group by, then the issue filters. The ‹ arrow collapses the panel. |

## What you can do {#ce-que-vous-pouvez-faire}

The actions common to all charts (filter, show the table, ask Alice for an analysis) are described in [2.5 The charts](./produit-graphiques.md). The period and the issue filters work as in the [Flow Time Histogram](./graphique-histogramme-temps-flux.md#ce-que-vous-pouvez-faire). The list of issues and the detailed view of an issue work as in the [Throughput Run](./graphique-suivi-debit.md#ce-que-vous-pouvez-faire). Specific to this chart:

- **Read the detail of a column**: move the mouse over it to see how many issues of each group have this efficiency.
- **Group the issues**: in Group by, choose Issue Type, Priority, Resolution, Feature, Version, Component or Label, then Apply. You can then see whether one group waits more than the others.
- **Zoom on a few values**: when many issues are at 0 % or at 100 %, the other columns become tiny. Drag the handles of the navigation bar, or the mouse over the chart, to enlarge them: the vertical axis adapts. The − button goes back to all the values.
- **List the issues of a column**: click it. The list opens on the right, under the efficiency value and its number of issues. It gives in particular for each issue its efficiency, its cycle time and its flagged time; Columns adds others, and a button detaches it into a window you can move.
- **See the detail of an issue**: click an issue in the list. Its detailed view gives its times, its efficiency, its flagged time and its path step by step, which shows where it waited; the arrows move to the previous or next issue, and the Open the issue in Jira button opens it in Jira.
- **List the issues of several columns**: turn on Multiple selection, then Shift + click on other columns. The list shows the number of columns selected and groups the issues by efficiency.
- **Export the chart**: the … button exports it as an image (PNG, JPG, SVG or PDF) or as data (JSON, CSV, XLSX, HTML or PDF), or prints it (Print); the icon next to it shows it full screen.

<figure>

![The Flow Efficiency chart after a zoom on low values, with the detail of a column](/img/fiches/graphique-flux-efficience/en/figure-62.png)

<figcaption>Figure 62 – Zoom on a few values</figcaption>
</figure>

<figure>

![The issues of three selected columns, grouped by efficiency](/img/fiches/graphique-flux-efficience/en/figure-63.png)

<figcaption>Figure 63 – The issues of several selected columns</figcaption>
</figure>

<figure>

![The detailed view of an issue, with its efficiency, its path and the tooltip of the Open the issue in Jira button](/img/fiches/graphique-flux-efficience/en/figure-64.png)

<figcaption>Figure 64 – The detailed view of an issue</figcaption>
</figure>

## How to read it {#comment-le-lire}

Read the chart in four steps:

1. **The two edges**: look first at the 0 % and 100 % columns. An issue at 0 % went through no active step; an issue at 100 % had no waiting. Two high peaks there question the measurement (skipped steps, steps wrongly classified) before they question your team.
2. **The level**: the 50 % line gives the median efficiency. The further left it is, the more time the issues spend waiting: the first lever is then waiting, not the speed of work.
3. **The spread**: zoom between the two edges. Columns close together show issues with a comparable path; scattered columns show that some wait a lot and others hardly at all.
4. **The issues**: open the columns on the left and look, in the path of each issue, for the step where it waited.

Always read the efficiency together with the flow time: a short issue may have a low efficiency without it being a problem, and a very long issue may have a high one. Keep in mind the number of issues as well: on a few issues, the efficiency says little.

## Use cases {#cas-dusage}

| Situation | What the chart shows | What you conclude |
| --- | --- | --- |
| Lead times are long and your team thinks it lacks people. | The highest columns and the 50 % line are on the left. | The issues wait more than they are worked on: reduce waiting before adding capacity. |
| Lead times are long, but your team sees no waiting. | Almost all the issues are close to 100 %. | Waiting is hidden in active steps, or the issues are too large: open the Flow Time Breakdown and review the settings of the steps. |
| Two high peaks, at 0 % and at 100 %, flatten the chart. | There is almost nothing between the two. | The measurement needs checking: issues moved straight to Done, statuses updated afterwards, steps wrongly classified. |
| You want to know which issues wait the most. | With Group by set to Priority or Issue Type, one group dominates the columns on the left. | These issues are set aside or depend on a validation: review how they are handled. |
| Your team has limited its work in progress. | From one period to the next, the 50 % line moves to the right. | The issues wait less: the action is paying off; confirm it on the flow time. |

## Signals to watch {#signaux-a-surveiller}

| Signal | What it may indicate |
| --- | --- |
| The 50 % line far to the left | Too much work in progress, queues between steps. |
| A peak at 100 % | Waiting steps missing from the workflow or declared as active: a measure that is too flattering. |
| A peak at 0 % | Issues that went through no active step: skipped steps, issues canceled or closed without work. |
| Columns scattered from 0 to 100 % | An irregular path: urgent work that jumps the queue, issues set aside. |
| A 50 % line that moves back from one period to the next | Waiting that settles in: slower validations, dependencies, changing priorities. |

## Alice’s analysis {#lanalyse-dalice}

On this chart, Alice analyzes how the issues are spread by efficiency. Her report starts with the period, the total number of issues, the issue types and the filters. If the chosen period is longer, a note states that the analysis covers at most the last 3 months. The report contains:

- **Summary**: the shape of the distribution and an overall comment.
- **Global efficiency level**: a verdict, the position of the median (P50) across five zones, from critical to excellent, and the P50, P75, P85 and P95 percentiles, with their interpretation.
- **Efficiency distribution**: the number of issues per efficiency value and the notable clusters.
- **Share by efficiency zone**: the number and share of issues in each of the five zones. The table gives the thresholds of each zone, which can change from one analysis to another.
- **Comparison by issue type**: for each type, its estimated median and its issues in the critical and excellent zones.
- **Extreme values**: the issues at 0 % (always waiting) and at 100 % (never waiting).
- **Main improvement lever**, **Identified risks**, with their likelihood and impact, **Recommendations** ranked by priority, with their expected impact, **Retro questions** and **Analysis limits**.

The report can be downloaded as HTML or PDF.

<figure>

![Alice’s analysis of the Flow Efficiency chart, with the summary and the global efficiency level](/img/fiches/graphique-flux-efficience/en/figure-65.png)

<figcaption>Figure 65 – Alice’s analysis of the Flow Efficiency chart</figcaption>
</figure>

**Example.** Out of 1,632 issues, Alice finds a distribution split in two: 774 issues at 0 % and 753 at 100 %, that is 93.6 % of the total. The verdict shown is “Good”, with a median of 49 %, but she warns that this does not reflect a genuinely efficient process: half of the issues record almost no active time, and nearly half no waiting. She sees a measurement problem rather than natural variations of the flow: active steps skipped or wrongly configured, issues created or closed afterwards. She points out two risks: unreliable delivery metrics, and hidden waiting that prevents finding the bottlenecks. She recommends checking how the steps are classified, updating the statuses as the work moves forward, and reviewing how tasks are created and closed.

**How to use it.** Do not stop at the verdict: read it with the extreme values, then compare them with the [Signals to watch](#signaux-a-surveiller) table. If Alice questions the measurement, first correct the classification of the steps. Otherwise, open the columns of the critical zone to see where the issues waited. The retro questions are a good starting point to discuss it with your team.

## Good to know {#bon-a-savoir}

- The efficiency of an issue is its time in the active steps, divided by its total time in the To Do and In Progress steps. Waiting before the work starts therefore counts too.
- The efficiency depends on the settings of the steps: for each WIP step, a switch indicates whether it is active work or waiting. See [2.9 Product settings](./produit-reglages.md).
- Waiting that happens in an active step (an issue in review that nobody looks at) counts as work. The real efficiency is then lower than the one shown.
- A low efficiency is not your team’s fault: it shows that the work waits between two steps. Aiming for 100 % makes no sense; follow its progress instead.
- Only the issues finished over the period are counted. An issue in progress for a long time does not appear yet: follow it with the [Aging](./graphique-vieillissement.md) chart.
- This chart has no choice of steps and no Blocked time filter: the efficiency always covers the whole path of the issue.
- Times are counted in working days, according to the product calendar: see [2.9 Product settings](./produit-reglages.md).
- The values proposed when the chart opens (period, filters) come from the default settings of the product: see [2.9 Product settings — Default Settings](./produit-reglages.md#reglages-par-defaut).
- In Table mode, each column is an efficiency value and each line a group: the table gives the number of issues. The Chart button goes back to the chart.

## See also {#voir-aussi}

[2.5 The charts](./produit-graphiques.md) · [2.5.3 Flow Time Histogram](./graphique-histogramme-temps-flux.md) · [2.5.4 Flow Time Scatterplot](./graphique-nuage-points-temps-flux.md) · [2.5.8 Flow Time Breakdown](./graphique-flux-par-etape.md) · [2.5.10 Aging](./graphique-vieillissement.md) · [2.4 The dashboards](./produit-tableaux-de-bord.md) — Efficiency card · [2.6 The issues list](./produit-liste-tickets.md) · [2.9 Product settings — Default Settings](./produit-reglages.md#reglages-par-defaut)
