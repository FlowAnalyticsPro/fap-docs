---
id: graphique-histogramme-temps-flux
slug: /graphique-histogramme-temps-flux
title: "2.5.3 Flow Time Histogram"
sidebar_label: "2.5.3 Flow Time Histogram"
sidebar_position: 5.03
guide_version: "8.1"
video: AAMVyXUnh8M
---

## What this chart is for {#a-quoi-sert-ce-graphique}

The Flow Time Histogram shows how the flow times of completed issues are distributed: how many issues took 1, 2, 3… days between the begin and end steps you chose. It answers two questions: how long does an issue usually take, and what lead time can you announce without too much risk?

It is the chart to open to commit to a lead time with a confidence level rather than an average, for example “85 % of issues are completed in 30 days or less”, and to spot the issues that took much longer than the others.

## Who it is for {#pour-qui}

- **Product Owner, delivery manager**: announce a lead time for a request, with the probability of meeting it.
- **Scrum Master, agile coach**: read the shape of the distribution, spot abnormally long or blocked issues and discuss them in the retrospective.
- **Manager**: compare lead times before and after a change in organization or practice.

## How to get there {#comment-y-acceder}

Product header › Charts › Flow Time Histogram.

## What you see {#ce-que-vous-voyez}

<figure>

![The Flow Time Histogram, with the detail of a bar and of the Cumulative % line](/img/fiches/graphique-histogramme-temps-flux/en/figure-34.png)

<figcaption>Figure 34 – The Flow Time Histogram</figcaption>
</figure>

| Element | What it shows |
| --- | --- |
| The Frequency bars | One bar per flow time, in days (horizontal axis): its height is the number of issues completed with this time (vertical axis). With Group by, each bar is split by group. |
| The Cumulative % line | For each flow time, the share of issues completed in this time or less (right axis). |
| The 25 %, 50 %, 75 %, 85 % and 98 % lines | The flow time percentiles, with their value in days: 85 % of the issues were completed in at most the value of the 85 % line. |
| The LCL and UCL lines | The lower and upper control limits: the range within which flow time normally varies. |
| The LNPL and UNPL lines | The lower and upper natural process limits. An issue beyond them deserves a look at its cause. |
| The Average line | The mean flow time, if the Average option is on. |
| The legend | Each element of the chart, with its value in days for the lines. |
| The navigation bar | Above the chart, an overview of all the flow times. |
| Multiple selection | Above the chart, the switch that lets you list the issues of several bars at once. |
| The distribution type | Below the chart, the shape of the flow time distribution, which tells whether its variability is under control. |
| The Filters panel | On the left: Period, Begin Step, End Step, Blocked time, Group by, then the issue filters and Average. The ‹ arrow collapses the panel. |

## What you can do {#ce-que-vous-pouvez-faire}

The actions common to all charts (filter, show the table, ask Alice for an analysis) are described in [2.5 The charts](./produit-graphiques.md). The list of issues and the detailed view of an issue work as in the [Throughput Run](./graphique-suivi-debit.md#ce-que-vous-pouvez-faire). Specific to this chart:

- **Choose the period**: a preset period, All, or Custom… to pick the dates.
- **Choose what is measured** with Begin Step and End Step: the flow time of an issue runs from its entry into the begin step to its entry into the end step. Both lists show the steps of the flow, grouped into To Do, In Progress and Done. For example, from the first in-progress step to the first done step, you measure the cycle time.
- **Choose how blocked time counts** with Blocked time: Included counts the total flow time, blocked time included; Excluded counts it without the blocked time; Only keeps just the time spent blocked.
- **Split the bars** with Group by: issue type, priority, resolution, feature, version, component, label or blocked time.
- **Filter the issues**: type, priority, resolution, feature, version, component, label, sprint and story points, and class of service depending on the product, then Apply. Reset filters goes back to the default values.
- **Show the average**: turn on Average to add the line of the mean flow time.
- **Read the detail of a bar**: hover over it to see its number of issues. Hover over the line to read the share of issues completed in this time or less.
- **Hide an element**: click its name in the legend, for example a Group by group; click again to show it.
- **Zoom in on a range of flow times**: drag the handles of the navigation bar.
- **List the issues of a bar**: click it. The list opens on the right with the issues that had this flow time. You can search for an issue, filter by type, sort the columns, choose the columns shown with Columns and detach the list in a window.
- **See the detail of an issue**: click an issue in the list. Its detailed view gives its lead, reaction and cycle times, its efficiency and its path step by step; the arrows move to the previous or next issue, and the Open the issue in Jira button opens it in Jira.
- **List the issues of several bars**: turn on Multiple selection, then Shift + click other bars. The list shows the number of columns selected and groups the issues by flow time.
- **Understand the distribution type**: click the ⓘ next to it. A window explains its impacts and the recommended actions.
- **Export the chart**: the … button exports it as an image (Image) or as data (Data), or prints it (Print); the icon next to it shows it full screen.

<figure>

![The issues of three selected bars, in a detached list](/img/fiches/graphique-histogramme-temps-flux/en/figure-35.png)

<figcaption>Figure 35 – The issues of three selected bars</figcaption>
</figure>

<figure>

![The detailed view of an issue, with the tooltip of the Open the issue in Jira button](/img/fiches/graphique-histogramme-temps-flux/en/figure-36.png)

<figcaption>Figure 36 – The detailed view of an issue</figcaption>
</figure>

## How to read it {#comment-le-lire}

Read the histogram in four steps:

1. **The peak**: the tallest bar gives the most frequent flow time, the 50 % line the median flow time: half of the issues were completed in this time or less.
2. **The spread**: the more the bars are grouped on the left, the shorter and more predictable the lead times. A wide gap between the 50 % and 85 % lines signals lead times that are hard to announce.
3. **The tail on the right**: a flow time never goes below zero, but it can stretch a lot. Isolated bars far to the right, beyond UNPL or UCL, are issues that waited, were blocked or were forgotten. Open them.
4. **The left side**: issues at 0 days may be genuinely small issues, or issues moved in one go from the begin step to the end step, without a real work phase.

To announce a lead time, start from a high line rather than from the peak: the 85 % line gives a lead time met by about 85 % of the issues. The average, pulled up by the tail, is a poor commitment.

## Use cases {#cas-dusage}

| Situation | What the chart shows | What you conclude |
| --- | --- | --- |
| A customer asks how long their request will take once started. | A peak at 4 days, a 50 % line at 9 days and an 85 % line at 30 days. | Announce 30 days with 85 % confidence, rather than the average or the peak. |
| The announced lead times are never met. | A tight peak on the left, but a long tail beyond UCL. | The usual lead time is fine, a few issues drift: open the bars of the tail and look for what held them up. |
| The team wonders how much of its lead times comes from blocked time. | With Blocked time on Excluded, the 85 % line moves clearly down compared with Included. | Blocked time weighs heavily: removing blockers will shorten lead times more than speeding up the work itself. |
| Several issues seem completed in 0 days. | A tall bar at 0 days, next to a normal distribution. | These issues do not really go through the flow: check how the team moves its issues before relying on the low percentiles. |

## Signals to watch {#signaux-a-surveiller}

| Signal | What it may indicate |
| --- | --- |
| A long tail on the right | Blocked issues, external dependencies, work started then dropped, or too much work in progress. |
| A wide gap between the 50 % and 85 % lines | Issues of very different sizes, or unpredictable waiting time between steps. |
| An average well above the 50 % line | A skewed distribution, pulled by a few very long issues. |
| Two separate peaks | Two kinds of work mixed together: two issue types, two teams, or a fast path and a slow path in the flow. Group by helps to separate them. |
| Isolated issues beyond UNPL or UCL | An exceptional event: a long blocker, a forgotten issue, old issues closed in a clean-up. |
| A tall bar at 0 days | Issues updated after the fact or closed without going through the flow. |
| A distribution that shifts to the right from one period to the next | Bigger issues, more waiting, or less capacity. |

## Alice’s analysis {#lanalyse-dalice}

On this chart, Alice produces a report in several parts:

- **Synthesis**: the shape of the distribution, the main markers and the lead time that can be announced.
- **Measurement anomaly**, when there is one: for example issues at 0 days, with their share of the total, their possible causes and their impact on the mean.
- **Distribution shape**: its type, the number of issues, the gap between mean and median, the clusters of values and the gaps between them.
- **Zones**: how the issues are split between the fast zone (up to P25), the normal zone (P25 to P75) and the slow zone (beyond P75), and the dominant zone.
- **SLE definition**: the recommended SLE, that is the time within which the team usually finishes an issue with a given probability, the table of percentiles and what they cover.
- **Flow time by group**, when the chart is grouped (for example Flow time by Priority): the gaps between groups, the slowest and fastest groups at P85, and for each group its issues, P50, P85 and share in the slow zone.
- **Risks identified**, with their likelihood and impact, **Recommendations** ranked by priority, **Retro questions** and **Analysis limits**.

The report can be downloaded as HTML or PDF.

<figure>

![Alice’s analysis of the Flow Time Histogram](/img/fiches/graphique-histogramme-temps-flux/en/figure-37.png)

<figcaption>Figure 37 – Alice’s analysis of the Flow Time Histogram</figcaption>
</figure>

**Example.** The analysis was run on the chart grouped by priority, over the whole period, but Alice limits it to the last 3 months, i.e. 89 issues. She describes a right-skewed distribution: a mean of 18 days well above the median of 12 days, and a long tail up to 108 days. She flags 4 issues at 0 days (4.5 %) as a measurement anomaly. She recommends an SLE of 36 days, at P85, defensible under conditions: one priority group needs 41 days at P85, while the others finish within 8 days. She sees three risks: delivery commitments distorted by a single blended SLE, aging work in the slowest group, and flow data polluted by the 0-day issues. She recommends in particular differentiated SLEs by priority, aging policies for the slow zone, investigating the root cause of the extreme outliers and cleaning up 0-day closures.

**How to use it.** Start from the synthesis and the recommended SLE, then compare the distribution shape and the zones with the [Signals to watch](#signaux-a-surveiller) table. Open the bars of the tail to see their issues, and decide with the team whether these are isolated cases or a lasting pattern. The retro questions are a good starting point for that discussion.

## Good to know {#bon-a-savoir}

- The histogram loses the order in time: it tells how many issues had a flow time, not when they were completed. To see a trend or date a long issue, open the [Flow Time Scatterplot](./graphique-nuage-points-temps-flux.md) or the [Flow Time Evolution](./graphique-evolution-temps-flux.md).
- Only completed issues are counted. An issue in progress for a long time does not appear yet: follow it with the [Aging](./graphique-vieillissement.md) chart.
- Flow times are counted in working days, according to the product calendar: see [2.9 Product settings](./produit-reglages.md).
- A long period gives a more stable distribution, but mixes the team’s old and new ways of working. After a change, prefer a recent period.
- Alice analyzes the last 3 months at most: if the chart period is longer, a note says so at the top of the report. Her figures may therefore differ from the lines of the chart.
- The values offered when the chart opens (period, steps, filters) come from the product default settings: see [2.9 Product settings — Default Settings](./produit-reglages.md#reglages-par-defaut).
- In Table mode, each column is a flow time, with its frequency and its cumulative %; when the chart is grouped, one row per group gives its issues, and a second table gives, for each group, its number of issues, its mean, P50 and P85. The Chart button goes back to the chart.

## See also {#voir-aussi}

[2.5 The charts](./produit-graphiques.md) · [2.5.2 Throughput Histogram](./graphique-histogramme-debit.md) · [2.5.4 Flow Time Scatterplot](./graphique-nuage-points-temps-flux.md) · [2.5.17 Story Point vs Cycle Time](./graphique-poids-tickets-temps-cycle.md) · [2.4 The dashboards](./produit-tableaux-de-bord.md) — Flow Time card · [2.6 The issues list](./produit-liste-tickets.md) · [2.9 Product settings — Default Settings](./produit-reglages.md#reglages-par-defaut)
