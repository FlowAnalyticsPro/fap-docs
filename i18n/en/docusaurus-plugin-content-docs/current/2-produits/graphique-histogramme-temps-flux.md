---
id: graphique-histogramme-temps-flux
slug: /graphique-histogramme-temps-flux
title: "2.5.3 Flow Time Histogram"
sidebar_label: "2.5.3 Flow Time Histogram"
sidebar_position: 5.03
guide_version: "8.1"
---

## What this chart is for {#a-quoi-sert-ce-graphique}

The Flow Time Histogram shows how the flow times of completed issues are distributed: how many issues took 1, 2, 3… working days to go through the flow. It answers two questions: how long does an issue usually take, and what lead time can we announce for an issue without too much risk?

It is the chart to open to commit to a lead time with a confidence level rather than an average, for example “85 % of issues are completed in 12 days or less”, and to spot the issues that took much longer than the others.

## Who it is for {#pour-qui}

- **Product Owner, delivery manager**: announce a lead time for a request, with the probability of meeting it.
- **Scrum Master, agile coach**: read the shape of the distribution, spot abnormally long issues and discuss them in the retrospective.
- **Manager**: compare lead times before and after a change in organization or practice.

## How to get there {#comment-y-acceder}

Product header › Charts › Flow Time Histogram.

## What you see {#ce-que-vous-voyez}

| Element | What it shows |
| --- | --- |
| The Frequency bars | One bar per flow time, in working days (horizontal axis): its height is the number of issues completed with this time (vertical axis). |
| The Cumulative % line | For each flow time, the share of issues completed in this time or less (right axis). |
| The percentile lines | The flow time percentiles, with their value in days: 85 % of the issues were completed in at most the value of the 85 % line. |
| The LCL and UCL lines | The lower and upper control limits: the range within which flow time normally varies. |
| The LNPL and UNPL lines | The lower and upper natural process limits. An issue beyond them deserves a look at its cause. |
| The legend | Each element of the chart, with its value in days for the lines. |
| The navigation bar | Above the chart, an overview of all the flow times. |
| Multiple selection | Above the chart, the switch that lets you list the issues of several bars at once. |
| The distribution type | Below the chart, the shape of the flow time distribution, which tells whether its variability is under control. |
| The Filters panel | On the left: the period, the flow time measured, then the issue filters. The ‹ arrow collapses the panel. |

## What you can do {#ce-que-vous-pouvez-faire}

The actions common to all charts (filter, show the table, ask Alice for an analysis) are described in [2.5 The charts](./produit-graphiques.md). The list of issues and the detailed view of an issue work as in the [Throughput Run](./graphique-suivi-debit.md#ce-que-vous-pouvez-faire). Specific to this chart:

- **Choose the period**: a preset period, All, or Custom… to pick the dates.
- **Choose the flow time measured**: the lead time, from the start to the end of the flow, the reaction time, spent in the to-do steps, or the cycle time, spent in the in-progress steps.
- **Filter the issues**: type, priority, resolution, feature, version, class of service, label and story points, then Apply. Reset filters goes back to the default values.
- **Read the detail of a bar**: hover over it to see how many issues had this flow time. Hover over the line to read the share of issues completed in this time or less.
- **List the issues of a bar**: click it. The list opens on the right with the issues that had this flow time. You can search for an issue, filter by type, sort the columns, choose the columns shown and detach the list in a window.
- **See the detail of an issue**: click an issue in the list. Its detailed view gives its times, its efficiency and its path step by step; the Open the issue in Jira button opens it in Jira.
- **List the issues of several bars**: turn on Multiple selection, then Shift + click other bars. The list groups the issues by bar.
- **Understand the distribution type**: click the ⓘ next to it. A window explains its impacts and the recommended actions.
- **Export the chart**: the … button exports it as an image (Image) or as data (Data), or prints it (Print); the icon next to it shows it full screen.

## How to read it {#comment-le-lire}

Read the histogram in four steps:

1. **The peak**: the tallest bar gives the most frequent flow time, the 50 % line the median: half of the issues were completed in this time or less.
2. **The spread**: the more the bars are grouped on the left, the shorter and more predictable the lead times. A wide gap between the 50 % and 85 % lines signals lead times that are hard to announce.
3. **The tail on the right**: a flow time never goes below zero, but it can stretch a lot. Isolated bars far to the right, beyond UNPL or UCL, are issues that waited, were blocked or were forgotten. Open them.
4. **The left side**: many issues at 0 or 1 day may be genuinely small issues, or issues moved straight to done without going through the flow.

To announce a lead time, start from a high line rather than from the peak: the 85 % line gives a lead time met by about 85 % of the issues. The average, pulled up by the tail, is a poor commitment.

## Use cases {#cas-dusage}

| Situation | What the chart shows | What you conclude |
| --- | --- | --- |
| A customer asks how long their request will take once started. | A peak at 4 days, a 50 % line at 5 days and an 85 % line at 11 days. | Announce 11 days with 85 % confidence, rather than the average. |
| The announced lead times are never met. | A tight peak on the left, but a long tail up to 40 days. | The usual lead time is fine, a few issues drift: open the bars of the tail and look for what held them up. |
| The team wants to know whether splitting issues has paid off. | Over the last 3 months, an 85 % line down from 15 to 9 days compared with the previous period. | The change shortens lead times: confirm it over a longer period before revising commitments. |
| Many issues seem completed in 0 days. | A very tall bar at 0 days, next to a normal distribution. | These issues do not go through the flow: check the flow settings and how the team updates its issues. |

## Signals to watch {#signaux-a-surveiller}

| Signal | What it may indicate |
| --- | --- |
| A long tail on the right | Blocked issues, external dependencies, work started then dropped, or too much work in progress. |
| A wide gap between the 50 % and 85 % lines | Issues of very different sizes, or unpredictable waiting time between steps. |
| Two separate peaks | Two kinds of work mixed together: two issue types, two teams, or a fast path and a slow path through the flow. |
| Isolated issues beyond UNPL or UCL | An exceptional event: blocking, forgotten issue, catching up on old issues. |
| A very tall bar at 0 or 1 day | Issues closed without going through the flow, or steps that are not tracked. |
| A distribution that shifts to the right from one period to the next | Bigger issues, more waiting, or a drop in capacity. |

## Alice’s analysis {#lanalyse-dalice}

On this chart, Alice produces a report in several parts: a synthesis, the shape of the flow time distribution, benchmarks for announcing a lead time, the risks identified, recommendations ranked by priority and the analysis limits.

The report can be downloaded as an HTML or PDF file.

**How to use it.** Start from the synthesis and the lead times Alice suggests announcing, then compare the shape of the distribution with the [Signals to watch](#signaux-a-surveiller) table. Open the bars of the tail to see their issues, and decide with the team whether they are isolated cases or a lasting pattern.

## Good to know {#bon-a-savoir}

- The histogram loses the order in time: it tells how many issues had a flow time, not when they were completed. To see a trend or date a long issue, open the Flow Time Scatterplot or the Flow Time Evolution.
- Only completed issues are counted. An issue in progress for a long time does not appear yet: follow it with the Aging chart.
- Flow times are counted in working days, according to the product calendar: see [2.9 Product settings](./produit-reglages.md).
- A long period gives a more stable distribution, but mixes the team’s old and new ways of working. After a change, prefer a recent period.
- Alice analyzes at most the last 3 months: if the period of the chart is longer, a note says so at the top of the report. Her figures may therefore differ from the lines of the chart.
- The values offered when the chart opens (period, filters) come from the default settings of the product: see [2.9 Product settings — Default Settings](./produit-reglages.md#reglages-par-defaut).
- In Table mode, each column is a flow time, with its frequency and its cumulative %.

## See also {#voir-aussi}

[2.5 The charts](./produit-graphiques.md) · [2.5.2 Throughput Histogram](./graphique-histogramme-debit.md) · [2.4 The dashboards](./produit-tableaux-de-bord.md) — Flow Time card · [2.6 The issues list](./produit-liste-tickets.md) · [2.9 Product settings — Default Settings](./produit-reglages.md#reglages-par-defaut)
