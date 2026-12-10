---
id: graphique-histogramme-debit
slug: /graphique-histogramme-debit
title: "2.5.2 Throughput Histogram"
sidebar_label: "2.5.2 Throughput Histogram"
sidebar_position: 5.02
guide_version: "8.1"
video: GWVzaAt7MaM
---

## What this chart is for {#a-quoi-sert-ce-graphique}

The Throughput Histogram shows how throughput is distributed: in how many cycles (weeks, fortnights, months…) the team completed 0, 1, 2, 3… issues. Where the [Throughput Run](./graphique-suivi-debit.md) lays throughput out over time, the histogram groups it to show its shape. It answers two questions: what throughput is usual, and what throughput can we commit to without too much risk?

It is the chart to open before committing to a number of issues per cycle, and to judge how reliable a forecast is: the tighter the distribution, the more precise the forecast.

## Who it is for {#pour-qui}

- **Product Owner, delivery manager**: know what number of issues per cycle to commit to, with a confidence level rather than an average.
- **Scrum Master, agile coach**: read the shape of the distribution, spot cycles at zero and batch deliveries, and discuss them in the retrospective.
- **Manager**: compare how regular delivery is before and after a change.

## How to get there {#comment-y-acceder}

Product header › Charts › Throughput Histogram.

## What you see {#ce-que-vous-voyez}

<figure>

![The Throughput Histogram, weekly cycle, with the detail of a bar and of the Cumulative % line](/img/fiches/graphique-histogramme-debit/en/figure-30.png)

<figcaption>Figure 30 – The Throughput Histogram, weekly cycle</figcaption>
</figure>

| Element | What it shows |
| --- | --- |
| The Frequency bars | One bar per throughput value, in issues completed per cycle (horizontal axis): its height is the number of cycles that had this throughput (vertical axis). |
| The Cumulative % line | For each throughput value, the share of cycles that delivered at most this number of issues (right axis). |
| The 25 %, 50 %, 75 %, 85 % and 98 % lines | The throughput percentiles, with their value in issues: 85 % of the cycles delivered at most the value of the 85 % line. |
| The LCL and UCL lines | The lower and upper control limits: the range within which throughput normally varies. |
| The LNPL and UNPL lines | The lower and upper natural process limits. A throughput beyond them deserves a look at its cause. |
| The legend | Each element of the chart, with its value in issues for the lines. |
| The navigation bar | Above the chart, an overview of all the throughput values. |
| Multiple selection | Above the chart, the switch that lets you list the issues of several bars at once. |
| The distribution type | Below the chart, the shape of the throughput distribution, which tells whether its variability is under control. |
| The Filters panel | On the left: Period, Cycle, Throughput by, Step or Status, then the issue filters. The ‹ arrow collapses the panel. |

## What you can do {#ce-que-vous-pouvez-faire}

The actions common to all charts (filter, show the table, ask Alice for an analysis) are described in [2.5 The charts](./produit-graphiques.md). The list of issues and the detailed view of an issue work as in the [Throughput Run](./graphique-suivi-debit.md#ce-que-vous-pouvez-faire). Specific to this chart:

- **Choose the period**: a preset period, All, or Custom… to pick the dates.
- **Choose the cycle**, that is the length over which throughput is counted: Daily, Weekly, Every 2 weeks, Every 3 weeks, Monthly or Yearly.
- **Choose what counts as done** with Throughput by:
  - **Step**: an issue counts when it reaches the step chosen in the Step list;
  - **Status**: an issue counts when it reaches the category chosen in the Status list: To Do, In Progress or Done.
- **Filter the issues**: type, priority, resolution, feature, version, class of service, label and story points, then Apply. Reset filters goes back to the default values.
- **Read the detail of a bar**: hover over it to see how many cycles had this throughput. Hover over the line to read the share of cycles that delivered at most this throughput.
- **List the issues of a bar**: click it. The list opens on the right with the issues completed during these cycles. You can search for an issue, filter by type, sort the columns, choose the columns shown and detach the list in a window.
- **See the detail of an issue**: click an issue in the list. Its detailed view gives its times, its efficiency and its path step by step; the Open the issue in Jira button opens it in Jira.
- **List the issues of several bars**: turn on Multiple selection, then Shift + click other bars. The list groups the issues by bar.
- **Understand the distribution type**: click the ⓘ next to it. A window explains its impacts and the recommended actions.
- **Export the chart**: the … button exports it as an image (Image) or as data (Data), or prints it (Print); the icon next to it shows it full screen.

<figure>

![The issues of three selected bars, in a detached list](/img/fiches/graphique-histogramme-debit/en/figure-31.png)

<figcaption>Figure 31 – The issues of three selected bars</figcaption>
</figure>

<figure>

![The detailed view of an issue, opened from the list of a bar](/img/fiches/graphique-histogramme-debit/en/figure-32.png)

<figcaption>Figure 32 – The detailed view of an issue</figcaption>
</figure>

## How to read it {#comment-le-lire}

Read the histogram in four steps:

1. **The peak**: the tallest bar gives the most frequent throughput, the 50 % line the median throughput.
2. **The spread**: the closer the bars are together, the more predictable the pace. A wide gap between the 25 % and 85 % lines signals irregular delivery.
3. **The left side**: the bars at 0 or 1 issue are cycles in which almost nothing was completed. Are they rare or frequent?
4. **The right side**: isolated bars far to the right, beyond UNPL or UCL, are delivery peaks. Open their issues before taking them into account.

The Cumulative % line gives the confidence attached to each throughput. To commit, start from the low end of the distribution rather than from the peak: the throughput of the 25 % line was reached or exceeded in about three cycles out of four.

## Use cases {#cas-dusage}

| Situation | What the chart shows | What you conclude |
| --- | --- | --- |
| The Product Owner must announce how many issues the team can complete per 2-week sprint. | With the Every 2 weeks cycle: a peak at 8 issues, a 25 % line at 6 and an 85 % line at 11. | Commit to 6, aim for 8, and confirm a date with [the forecast](./produit-prevision.md). |
| The team says it is “regular”, but stakeholders see nothing arrive in some weeks. | A tall bar at 0 issues, next to a group of bars between 5 and 9. | Delivery happens in batches: look for what holds up the end of the work, for example a grouped acceptance test or release. |
| A forecast gives a very wide range of dates. | Bars spread from 0 to 15 issues, with no clear peak. | Throughput variability widens the forecast: reduce issue size and work in progress before looking for more precision. |
| An isolated bar on the far right pulls the percentiles up. | A bar at 19 issues, beyond UNPL. | Click it to see its issues: a mass closure does not reflect the real pace. |

## Signals to watch {#signaux-a-surveiller}

| Signal | What it may indicate |
| --- | --- |
| A tall bar at 0 issues | Batch delivery, interruptions (holidays, release freeze), or issues that do not reach the chosen step. |
| Very spread-out bars, with no clear peak | Issues of very different sizes, too much work in progress, priorities that change often. |
| Two separate peaks | Two ways of working mixed together: two types of work, two teams, or a change during the period. |
| Isolated bars beyond UNPL or UCL | An exceptional event: mass closure, backlog clean-up, catching up on old issues. |
| A peak that moves to the left from one period to the next | A lasting drop in capacity, more invisible work, or bigger issues. |
| A distribution suddenly much tighter or shifted to the right | Issues split more finely, or a workflow change: check the settings before concluding. |

## Alice’s analysis {#lanalyse-dalice}

On this chart, Alice produces a report in several parts:

- **Synthesis**: the throughput observed and the main point to remember.
- **Distribution shape**: its type, the number of cycles, the groups of values (clusters) and the gaps between them.
- **Zones**: how the cycles split between the low, central and high zones, and the dominant zone.
- **Planning**: a verdict, the committable capacity, the ceiling capacity, the dispersion ratio, the recommended commitment basis and the values to avoid.
- **Risks identified**, **Recommendations** ranked by priority, **Retro questions** and **Analysis limits**.

The report can be downloaded as an HTML or PDF file.

<figure>

![Alice’s analysis of the Throughput Histogram](/img/fiches/graphique-histogramme-debit/en/figure-33.png)

<figcaption>Figure 33 – Alice’s analysis of the Throughput Histogram</figcaption>
</figure>

**Example.** The chart of figure 30 covers the whole year, but Alice limits her analysis to the last 3 months, that is 14 weekly cycles, and no issue was completed in them. She describes a sparse distribution, concentrated in a single group at 0 issues, finds planning unreliable and gives a commitment basis of zero. She sees two risks, delivery stalling completely and forecasts that cannot be relied on. She recommends first validating the board mapping and the configuration of the Done state, then auditing the work in progress, and suspending throughput-based commitments until the flow resumes. For an analysis of the usual pace, choose a period in which the team delivered.

**How to use it.** Start from the planning verdict and the recommended commitment basis, then compare the shape and the zones with the [Signals to watch](#signaux-a-surveiller) table. Open the bars concerned to see their issues, and decide with the team whether it is a one-off event or a lasting pattern. The retro questions are a good starting point for that discussion.

## Good to know {#bon-a-savoir}

- The histogram loses the order of the cycles: it tells how many times a throughput was reached, not when. To see a trend or date a peak, open the [Throughput Run](./graphique-suivi-debit.md).
- Throughput counts issues, not points or days: a big issue and a small one count the same.
- The current cycle is often incomplete: it can inflate the bars on the left.
- A long period gives a more stable distribution, but mixes the team’s old and new ways of working. After a change, prefer a recent period.
- Alice analyzes at most the last 3 months: if the period of the chart is longer, a note says so at the top of the report. Her figures may therefore differ from the lines of the chart.
- The values offered when the chart opens (period, cycle, step, filters) come from the default settings of the product: see [2.9 Product settings — Default Settings](./produit-reglages.md#reglages-par-defaut).
- In Table mode, each column is a throughput value, with its frequency and its cumulative %.

## See also {#voir-aussi}

[2.5 The charts](./produit-graphiques.md) · [2.5.1 Throughput Run](./graphique-suivi-debit.md) · [2.5.3 Flow Time Histogram](./graphique-histogramme-temps-flux.md) · [2.7 The forecast](./produit-prevision.md) · [2.9 Product settings — Default Settings](./produit-reglages.md#reglages-par-defaut)
