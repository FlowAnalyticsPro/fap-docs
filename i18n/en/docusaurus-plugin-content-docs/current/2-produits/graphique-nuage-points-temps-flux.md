---
id: graphique-nuage-points-temps-flux
slug: /graphique-nuage-points-temps-flux
title: "2.5.4 Flow Time Scatterplot"
sidebar_label: "2.5.4 Flow Time Scatterplot"
sidebar_position: 5.04
guide_version: "8.1"
video: lzvYwxx4stU
---

## What this chart is for {#a-quoi-sert-ce-graphique}

The Flow Time Scatterplot shows, issue by issue, the flow time of each completed issue, at its end date. It answers two questions: is the flow time stable over time, and which issues fall outside the norm?

Unlike the [Flow Time Histogram](./graphique-histogramme-temps-flux.md), which shows how flow times are distributed, the scatterplot keeps the order in time: you see when each issue was completed, and so the trends, the batch deliveries and the long issues at their date.

## Who it is for {#pour-qui}

- **Product Owner, delivery manager**: announce a lead time with the probability of meeting it, and check that it still holds over the last weeks.
- **Scrum Master, agile coach**: spot the issues outside the norm, date them, see what blocked time cost them, and discuss them in the retrospective.
- **Manager**: see the effect of a change in organization or practice on lead times, from the date it happened.

## How to get there {#comment-y-acceder}

Product header › Charts › Flow Time Scatterplot.

## What you see {#ce-que-vous-voyez}

<figure>

![The Flow Time Scatterplot excluding blocked time, with the blocked issues in red and the detail of a point](/img/fiches/graphique-nuage-points-temps-flux/en/figure-38.png)

<figcaption>Figure 38 – The Flow Time Scatterplot, excluding blocked time</figcaption>
</figure>

| Element | What it shows |
| --- | --- |
| The dots | One dot per completed issue: its end date on the horizontal axis, its flow time in days on the vertical axis. A filled dot is a single issue, a circle several issues completed the same day with the same flow time. The vertical axis takes the name of the time measured, for example the cycle time. |
| The blocked issues | In red, if the Highlight the blocked issues option is on: the issues that stayed blocked for at least half a day in the flow. |
| The 25 %, 50 %, 75 %, 85 % and 98 % lines | The flow time percentiles, with their value in days: 85 % of the issues were completed in at most the value of the 85 % line. |
| The LCL and UCL lines | The lower and upper control limits: the range within which flow time normally varies. |
| The LNPL and UNPL lines | The lower and upper natural process limits. An issue beyond them deserves a look at its cause. |
| The Average line and the Moving Average curve | The mean flow time, and its moving average over the chosen number of days, if these options are on. |
| The legend | Each element of the chart, with its value in days for the lines. |
| The navigation bar | Above the chart, an overview of the whole period. |
| Multiple selection | Above the chart, the switch that lets you list the issues of several points at once. |
| The distribution type | Below the chart, the shape of the flow time distribution, which tells whether its variability is under control. |
| The Filters panel | On the left: Period, Begin Step, End Step, Blocked time, then the issue filters, Average, Moving Average and Highlight the blocked issues. The ‹ arrow collapses the panel. |

## What you can do {#ce-que-vous-pouvez-faire}

The actions common to all charts (filter, show the table, ask Alice for an analysis) are described in [2.5 The charts](./produit-graphiques.md). Period, Begin Step, End Step, Blocked time and the issue filters work as in the [Flow Time Histogram](./graphique-histogramme-temps-flux.md#ce-que-vous-pouvez-faire); this chart has no Group by. The list of issues and the detailed view of an issue work as in the [Throughput Run](./graphique-suivi-debit.md#ce-que-vous-pouvez-faire). Specific to this chart:

- **See what blocked time costs**: with Blocked time on Excluded, the title carries the Excluding blocked time tag and a banner tells how many issues come down, the new value of the 85 % line and the largest gaps. A grey circle, linked to each point, shows its position in total time.
- **Highlight the blocked issues**: turn on the option to color in red the issues that stayed blocked in the flow.
- **Show the average**: turn on Average for the line of the mean flow time, and Moving Average for the moving average curve, choosing its number of days.
- **Read the detail of a point**: hover over it to see its date, its flow time and its issue, and, if it was blocked, how long.
- **Zoom in on part of the period**: drag the mouse across the chart to select dates; the − button returns to the whole period.
- **List the issues of a point**: click it. The list opens on the right, under the date and flow time of the point. It gives for each issue its flow time, its end date, its time blocked in the flow and its time excluding blocked; Columns adds others.
- **See the detail of an issue**: click an issue in the list. Its detailed view gives its times, its efficiency, its blocked time and its path step by step; the arrows move to the previous or next issue, and the Open the issue in Jira button opens it in Jira.
- **List the issues of several points**: turn on Multiple selection, then Shift + click other points. The list shows the number of points selected and groups the issues by point.
- **Understand the distribution type**: click the ⓘ next to it. A window explains its impacts and the recommended actions.
- **Export the chart**: the … button exports it as an image (PNG, JPG, SVG or PDF) or as data (Data), or prints it (Print); the icon next to it shows it full screen.

<figure>

![The issues of five selected points](/img/fiches/graphique-nuage-points-temps-flux/en/figure-39.png)

<figcaption>Figure 39 – The issues of five selected points</figcaption>
</figure>

<figure>

![The detailed view of an issue, with the tooltip of the Open the issue in Jira button](/img/fiches/graphique-nuage-points-temps-flux/en/figure-40.png)

<figcaption>Figure 40 – The detailed view of an issue</figcaption>
</figure>

## How to read it {#comment-le-lire}

Read the scatterplot in four steps:

1. **Below the 85 % line**: these points are the team’s usual way of working. The 85 % line gives the lead time you can announce with good confidence, rather than the average, pulled up by the long issues.
2. **Above it**: these are the exceptions, the ones to understand. A point beyond UNPL or UCL is an issue that waited, was blocked or was forgotten; its position on the time axis tells when it was completed. Open it.
3. **The columns of points**: several issues completed on the same date, with very different times, signal a batch delivery: end of sprint, grouped release or clean-up of old issues.
4. **The trend**: follow the cloud and the moving average from left to right. If the cloud looks the same from one month to the next, the past is a good guide to forecast the future; if it rises or spreads, lead times are getting worse.

To know how much blocked time weighs, set Blocked time to Excluded: the further a point moves down from its grey circle, the more time the issue lost while blocked.

## Use cases {#cas-dusage}

| Situation | What the chart shows | What you conclude |
| --- | --- | --- |
| A customer asks how long their request will take once started. | An 85 % line at 20 days, and recent points spread like the older ones. | Announce 20 days with 85 % confidence: the lead time still holds over the recent period. |
| The team changed its way of working two months ago. | Since that date, the points are lower and the moving average has gone down. | The change shortens lead times: narrow the period to after the change to recompute the lines before reviewing commitments. |
| The long issues are almost all red. | With Blocked time on Excluded, they move far down from their grey circle and the 85 % line drops clearly. | Blocked time makes the lead times: removing blockers will shorten them more than speeding up the work itself. |
| Many issues are completed on the same day. | Columns of points on a few dates, with times from 0 days to several months. | A batch delivery or a clean-up: open these points and see with the team how it closes its issues. |

## Signals to watch {#signaux-a-surveiller}

| Signal | What it may indicate |
| --- | --- |
| Isolated points very high up | An exceptional event: a long blocker, an external dependency, a forgotten issue. Hover over them to see the issue, then look for the cause. |
| A rising moving average | A flow time getting worse: bigger issues, more waiting, too much work in progress. |
| Issues completed in bulk on the same date | Work delivered in batches, which lengthens lead times, or issues closed after the fact. |
| A cloud that spreads over time | Lead times less and less predictable. |
| Many points at 0 days | Issues closed without going through the flow. |
| Many red points above the 85 % line | Lead times made mostly of blocked time. |
| A clear break at a date | A change in the team, in the flow or in the way issues are updated. |

## Alice’s analysis {#lanalyse-dalice}

On this chart, Alice produces a report in several parts:

- **Synthesis**: what the scatterplot shows, its breaks and its main outliers.
- **Measurement anomaly**, when there is one: for example issues at 0 days, with their number, their dates and their pattern.
- **Batch behaviour**: the dates when at least 3 issues were closed, the issues delivered in batches, and for each batch its flow times, homogeneous or heterogeneous.
- **Temporal trend**: the trend of the flow time, a table by month (issues, average, minimum, maximum) and the gaps without any closure.
- **Outliers beyond P85**: the number of issues beyond P85 and UCL, their concentration and the list of the longest ones.
- **Flow continuity**: the days with at least one delivery, the delivery density and the longest gap without delivery.
- **Identified risks**, with their likelihood and impact, **Recommendations** ranked by priority, **Retro questions** and **Analysis limits**.

The report can be downloaded as HTML or PDF.

<figure>

![Alice’s analysis of the Flow Time Scatterplot](/img/fiches/graphique-nuage-points-temps-flux/en/figure-41.png)

<figcaption>Figure 41 – Alice’s analysis of the Flow Time Scatterplot</figcaption>
</figure>

**Example.** The chart covers the whole period, but Alice limits her analysis to the last 3 months, i.e. 87 issues. She describes a push delivery model rather than a continuous pull flow: about 60 % of the issues were closed on a few batch dates, often in batches that mix fast tasks and stale work. She flags 3 issues at 0 days as a measurement anomaly, and 13 issues beyond P85, 10 of them closed on a single date, including one of 108 days beyond the UCL. The trend is improving: the average cycle time drops from about 28 days in September to about 12 days in December. Deliveries took place on only 34 of 92 calendar days. She sees three risks: delivery clumping and feedback delays, hidden stagnation of work in progress, and flow metrics distorted by 0-day closures. She recommends in particular strict work in progress limits, reviewing the age of work items in daily stand-ups and clear entry criteria for the in-progress steps.

**How to use it.** Start from the synthesis, then compare the batches, the trend and the outliers with the [Signals to watch](#signaux-a-surveiller) table. Open the points mentioned to see their issues, and decide with the team whether these are isolated cases or a lasting pattern. The retro questions are a good starting point for that discussion.

## Good to know {#bon-a-savoir}

- The scatterplot keeps the order in time, the histogram does not. To read the shape of the flow time distribution, open the [Flow Time Histogram](./graphique-histogramme-temps-flux.md).
- Only completed issues are counted. An issue in progress for a long time does not appear yet: follow it with the [Aging](./graphique-vieillissement.md) chart.
- Flow times are counted in working days, according to the product calendar: see [2.9 Product settings](./produit-reglages.md).
- Alice analyzes at most the last 3 months: if the period of the chart is longer, a note says so at the top of the report. Her figures may therefore differ from the lines of the chart.
- The values proposed when the chart opens (period, steps, filters) come from the default settings of the product: see [2.9 Product settings — Default Settings](./produit-reglages.md#reglages-par-defaut).
- In Table mode, each column is a point: its date, its flow time and its number of issues. The Chart button returns to the chart.

## See also {#voir-aussi}

[2.5 The charts](./produit-graphiques.md) · [2.5.3 Flow Time Histogram](./graphique-histogramme-temps-flux.md) · [2.5.5 Flow Time Evolution](./graphique-evolution-temps-flux.md) · [2.5.7 Flow Time Trend](./graphique-tendance-temps-flux.md) · [2.5.8 Flow Time Breakdown](./graphique-flux-par-etape.md) · [2.5.10 Aging](./graphique-vieillissement.md) · [2.5.15 Due Date Scatterplot](./graphique-nuage-points-echeances.md) · [2.4 The dashboards](./produit-tableaux-de-bord.md) — Flow Time card · [2.6 The issues list](./produit-liste-tickets.md) · [2.9 Product settings — Default Settings](./produit-reglages.md#reglages-par-defaut)
