---
id: graphique-flux-par-etape
slug: /graphique-flux-par-etape
title: "2.5.8 Flow Time Breakdown"
sidebar_label: "2.5.8 Flow Time Breakdown"
sidebar_position: 5.08
guide_version: "8.1"
video: PfeFZAOuvws
---

## What this chart is for {#a-quoi-sert-ce-graphique}

The Flow Time Breakdown shows the time that the issues finished over the period spend in each step of the workflow. For each step, a column gives the 25 %, 50 %, 75 %, 85 % and 98 % percentiles and the average of this time; the waiting steps are marked. A second chart, Share of time blocked, by step, gives for each step the share of its time spent blocked. Together, they answer two questions: in which step is the time lost, and is this step working, waiting or blocked?

It complements the other flow time charts: the [Flow Time Histogram](./graphique-histogramme-temps-flux.md) and the [Flow Time Scatterplot](./graphique-nuage-points-temps-flux.md) show the flow time from end to end, issue by issue; the [Flow Time Trend](./graphique-tendance-temps-flux.md) follows how it evolves cycle after cycle. The Flow Time Breakdown splits this time by step to point to the bottleneck. The [Flow Efficiency](./graphique-flux-efficience.md) chart, for its part, compares active work time with total time.

## Who it is for {#pour-qui}

- **Scrum Master, agile coach**: spot the step that slows the flow down and discuss it with your team in the retrospective.
- **Product Owner, delivery manager**: understand what the announced lead times are made of, and which step to act on to reduce them.
- **Manager**: see where waiting and blockers build up, and check the effect of an organizational change on a step.

## How to get there {#comment-y-acceder}

Product header › Charts › Flow Time Breakdown.

## What you see {#ce-que-vous-voyez}

<figure>

![The Flow Time Breakdown, with the detail of a step, and below it the Share of time blocked, by step](/img/fiches/graphique-flux-par-etape/en/figure-54.png)

<figcaption>Figure 54 – The Flow Time Breakdown</figcaption>
</figure>

**The Flow Time Breakdown chart**

| Element | What it shows |
| --- | --- |
| The columns | One column per step of the workflow, in the order of the workflow (horizontal axis), on the time spent in the step, in days (vertical axis). The vertical axis takes the name of the measured time, for example the cycle time. |
| The color bands | Each column is split into percentile bands: 0–25 %, 25–50 %, 50–75 %, 75–85 % and 85–98 %. The top of each band is the percentile of the step: the top of the 25–50 % band is the median, the top of the column the 98 %. |
| The AVERAGE line | The average time spent in the step. An issue that did not go through the step counts as 0 in its average. |
| The waiting steps | The hatched background and the WAITING label above the column, the name of the step in italics: the inactive steps of the workflow, To Do or inactive In Progress. |
| The legend | The bands, the average and the two types of waiting step: Waiting – To Do and Waiting – In Progress, inactive. |
| The navigation bar | Above the chart, an overview of all the steps. |
| Multiple selection | Above the chart, the switch that lists the issues of several steps at once. |
| The Filters panel | On the left: Period, Step(s), Blocked time, Group by, Waiting steps, then the issue filters. The ‹ arrow collapses the panel. |

<figure>

![The Share of time blocked, by step](/img/fiches/graphique-flux-par-etape/en/figure-55.png)

<figcaption>Figure 55 – The Share of time blocked, by step</figcaption>
</figure>

**The Share of time blocked, by step chart**

| Element | What it shows |
| --- | --- |
| The bars | One bar per step, aligned with the column of the chart above: the share of the time spent in the step during which the issues were blocked, as a percentage. |
| The arrow | On the right of the title, it collapses this chart. |

## What you can do {#ce-que-vous-pouvez-faire}

The actions common to all charts (filter, show the table, ask Alice for an analysis) are described in [2.5 The charts](./produit-graphiques.md). Period, Blocked time and the issue filters work as in the [Flow Time Histogram](./graphique-histogramme-temps-flux.md#ce-que-vous-pouvez-faire). The list of issues and the detailed view of an issue work as in the [Throughput Run](./graphique-suivi-debit.md#ce-que-vous-pouvez-faire). Specific to this chart:

- **Choose the steps shown**: in Step(s), remove a step or add one, to do or in progress; All and None select or remove all the steps.
- **Mark the waiting steps**: the Waiting steps switch shows apart the inactive steps of the workflow (To Do, inactive In Progress), as in the calculation of the efficiency. Turned off, all the steps look the same.
- **Read the detail of a step**: move the mouse over its column to see its 98 %, 85 %, 75 %, 50 % and 25 % percentiles in days and its average, and, for a waiting step, its type.
- **See what blockers cost**: with Blocked time set to Excluded, the chart shows the EXCLUDING BLOCKED TIME label and a message gives the most affected step, with the share of its mean time spent blocked.
- **Group the issues**: in Group by, replace Percentiles with Issue Type, Priority, Resolution, Feature, Version, Component or Label. Each column is then the average of the step, split according to the share of each group; hovering gives the detail of the group.
- **Show a heat map**: the Heat map button shows the same values in a grid, one column per step and one line per percentile and for the average (or per group); the darker the cell, the longer the time. The Columns button goes back to the columns.
- **Zoom on a few steps**: drag the handles of the navigation bar, or the mouse over the chart; the − button goes back to all the steps.
- **List the issues of a step**: click its column, or a cell of the heat map. The list opens on the right, under the name of the step and its number of issues. It gives in particular for each issue its cycle time, its end date, its time blocked in the flow and its time excluding blocked time; Columns adds others, and a button detaches it into a window you can move.
- **See the detail of an issue**: click an issue in the list. Its detailed view gives its times, its efficiency, its flagged time and its path step by step; the arrows move to the previous or next issue, and the Open the issue in Jira button opens it in Jira.
- **List the issues of several steps**: turn on Multiple selection, then Shift + click on other columns. The list shows the number of columns selected and groups the issues by step.
- **Export the chart**: the … button exports it as an image (PNG, JPG, SVG or PDF) or as data (JSON, CSV, XLSX, HTML or PDF), or prints it (Print); the icon next to it shows it full screen.

<figure>

![The heat map, with the detail of a step](/img/fiches/graphique-flux-par-etape/en/figure-56.png)

<figcaption>Figure 56 – The heat map</figcaption>
</figure>

<figure>

![The Flow Time Breakdown excluding blocked time, grouped by priority, with the message on the most affected step](/img/fiches/graphique-flux-par-etape/en/figure-57.png)

<figcaption>Figure 57 – Excluding blocked time, grouped by priority</figcaption>
</figure>

<figure>

![The issues of three selected steps, grouped by step](/img/fiches/graphique-flux-par-etape/en/figure-58.png)

<figcaption>Figure 58 – The issues of several selected steps</figcaption>
</figure>

<figure>

![The detailed view of an issue, with the tooltip of the Open the issue in Jira button](/img/fiches/graphique-flux-par-etape/en/figure-59.png)

<figcaption>Figure 59 – The detailed view of an issue</figcaption>
</figure>

## How to read it {#comment-le-lire}

Read the two charts together, in four steps:

1. **The longest step**: spot the column with the highest average. It is the step that weighs the most in the flow time, the first candidate for the bottleneck.
2. **The median and the long delays**: in each column, compare the top of the 25–50 % band (the median) with the top of the column (the 98 %). A low median with a very high column points to a step that most issues go through quickly, but where a few stay a very long time.
3. **Waiting**: a high waiting step shows issues that wait for what comes next rather than being worked on. The lever is then the handoff between steps, not capacity.
4. **Blockers**: look at the bar of the same step in the Share of time blocked. A long step with a high blocked share calls for dealing with the blockers rather than speeding up the work.

Keep in mind the number of issues that went through each step, given by the list and by the table: the percentiles of a step that few issues went through say little.

## Use cases {#cas-dusage}

| Situation | What the chart shows | What you conclude |
| --- | --- | --- |
| Lead times get longer for no obvious reason. | One step has a clearly higher average than the others. | This step is the bottleneck: limit the work in progress there and focus your team’s help on it. |
| Your team thinks it lacks people. | The time builds up in a waiting step, before or after a work step. | The problem comes from waiting, not from capacity: review the handoff between these steps. |
| An active step has a very low median and a very high 98 %. | Most issues go through it quickly, a few stay there for weeks. | Waiting or rework loops are hidden in this step: open its longest issues, and consider an explicit waiting step. |
| You wonder whether blockers make the lead times. | The Share of time blocked is high on one step; with Blocked time set to Excluded, its column drops clearly. | Blockers build up in this step: look for their cause (dependency, external validation) and agree on a rule to deal with them. |
| You want to know which type of issue slows down a step. | With Group by set to Issue Type, one type takes the largest part of the column of the step. | This type of issue is too large or poorly prepared for this step: split it or prepare it differently. |

## Signals to watch {#signaux-a-surveiller}

| Signal | What it may indicate |
| --- | --- |
| A step that takes the largest share of the time | A bottleneck: too much work in progress, a scarce skill, an external dependency. |
| A waiting step higher than the work steps | Queues between steps: handoffs, validations, changing priorities. |
| A 98 % far above the median in a step | An unpredictable step: a few forgotten, blocked or oversized issues. |
| An average well above the median | A long tail: a few very long issues pull the average up. |
| A high share of time blocked on a step | Blockers that last: dependencies, waiting for validation, unavailable environments. |
| A median of 0 days in a step | A step that more than half of the issues skip: a workflow that does not reflect your team’s practice. |

## Alice’s analysis {#lanalyse-dalice}

On this chart, Alice analyzes the time spent in each step. Her report recalls at the top the period, the steps analyzed, the total cycle time (the sum of the averages of the steps), the issue types and the filters. If the selected period is longer, a note states that the analysis was limited to the last 3 months. The report includes:

- **Synthesis**: the average total time, the apparent efficiency and an overall comment on how the time is split between the steps.
- **Flow Efficiency**: a verdict, the total cycle time, the active time, the waiting time, the flow efficiency and the cycle time distribution between active and waiting, with their interpretation.
- **The bottleneck**: the longest step, with its mean cycle time, its share of the total, its median (P50) and its type, active or waiting.
- **Workflow step detail**: the proportional split of the cycle time, then a table by step (type, average, P50, gap between the mean and the P50, share, average by issue type) and alerts on the atypical steps.
- **Identified risks**, with their likelihood and impact, **Recommendations** ranked by priority, with their expected impact and the step concerned, **Retro questions** and **Analysis limits**.

The report can be downloaded as HTML or PDF.

<figure>

![Alice’s analysis of the Flow Time Breakdown, with the synthesis and the flow efficiency](/img/fiches/graphique-flux-par-etape/en/figure-60.png)

<figcaption>Figure 60 – Alice’s analysis of the Flow Time Breakdown</figcaption>
</figure>

**Example.** Over the last 3 months, Alice notes an average total cycle time of 27.20 days and an apparent flow efficiency of 96.66 %. She explains that this good verdict mostly comes from review and validation phases being classified as active work rather than as queues. The workflow is dominated by two active steps, development (12.42 days) and code review (9.62 days), which together account for over 81 % of the flow time. She points to development as the critical bottleneck (45.7 % of the time, with a median of 3.03 days). She also reports heavy tails, with a 98 % of 101.26 days in development and 80.03 days in code review, and downstream steps with a median of 0, a sign of steps that many issues bypass. She sees three risks: unpredictable delivery commitments, review stagnation and an inconsistent QA and validation path. She recommends WIP limits and pull policies in code review, breaking down the largest issues and swarming on aging work in development, and standard routing criteria for QA and validation.

**How to use it.** Start from the synthesis and the bottleneck, then compare the step detail with the [Signals to watch](#signaux-a-surveiller) table. Open the steps Alice points to in order to see their longest issues, and check in the Share of time blocked whether blockers play a part. The retro questions are a good starting point to discuss it with your team.

## Good to know {#bon-a-savoir}

- The chart measures the time spent in each step: for the flow time from end to end, issue by issue, open the [Flow Time Scatterplot](./graphique-nuage-points-temps-flux.md); for how it evolves over time, the [Flow Time Trend](./graphique-tendance-temps-flux.md).
- Only the issues finished over the period are counted. An issue in progress for a long time does not appear yet: follow it with the [Aging](./graphique-vieillissement.md) chart.
- The waiting steps are those that FAP considers inactive for the calculation of the efficiency. Waiting that happens in an active step (an issue in review that nobody looks at) does not show as such: a large gap between the median and the 98 % of an active step is often the sign of it.
- With Blocked time set to Excluded, the time excluding blocked time is a projection: it feeds neither the service level expectation, nor the forecast, nor the dashboard cards.
- Times are counted in working days, according to the product calendar: see [2.9 Product settings](./produit-reglages.md).
- The values proposed when the chart opens (period, steps, filters) come from the default settings of the product: see [2.9 Product settings — Default Settings](./produit-reglages.md#reglages-par-defaut).
- In Table mode, each column is a step: its type (Active or Waiting), its 25 %, 50 %, 75 %, 85 % and 98 % percentiles, its average, the number of issues blocked in the step, the number of issues that went through the step and the number of issues of the period. The Chart button goes back to the chart.

## See also {#voir-aussi}

[2.5 The charts](./produit-graphiques.md) · [2.5.3 Flow Time Histogram](./graphique-histogramme-temps-flux.md) · [2.5.4 Flow Time Scatterplot](./graphique-nuage-points-temps-flux.md) · [2.5.7 Flow Time Trend](./graphique-tendance-temps-flux.md) · [2.5.9 Flow Efficiency](./graphique-flux-efficience.md) · [2.5.10 Aging](./graphique-vieillissement.md) · [2.5.14 Cumulative Flow](./graphique-flux-cumule.md) · [2.6 The issues list](./produit-liste-tickets.md) · [2.9 Product settings — Default Settings](./produit-reglages.md#reglages-par-defaut)
