---
id: graphique-nuage-points-temps-flux
slug: /graphique-nuage-points-temps-flux
title: "2.5.4 Flow Time Scatterplot"
sidebar_label: "2.5.4 Flow Time Scatterplot"
sidebar_position: 5.04
guide_version: "8.1"
---

## What this chart is for {#a-quoi-sert-ce-graphique}

The Flow Time Scatterplot places each completed issue at its completion date (horizontal axis) and at the height of its flow time, in days (vertical axis). It answers two questions: what lead time can you announce without too much risk, and is this lead time getting better or worse over time?

Unlike the [Flow Time Histogram](./graphique-histogramme-temps-flux.md), which shows how flow times are distributed, the scatterplot keeps the order in time: you see when each issue was completed, and so the trends, the breaks and the long issues at their date.

## Who it is for {#pour-qui}

- **Product Owner, delivery manager**: announce a lead time with the probability of meeting it, and check that it still holds over the last weeks.
- **Scrum Master, agile coach**: spot abnormally long issues, date them and discuss them in the retrospective.
- **Manager**: see the effect of a change in organization or practice on lead times, from the date it happened.

## How to get there {#comment-y-acceder}

Product header › Charts › Flow Time Scatterplot.

## What you see {#ce-que-vous-voyez}

| Element | What it shows |
| --- | --- |
| The dots | One dot per completed issue: its completion date on the horizontal axis, its flow time in days on the vertical axis. With Group by, each group has its own color. |
| The 25 %, 50 %, 75 %, 85 % and 98 % lines | The flow time percentiles, with their value in days: 85 % of the issues were completed in at most the value of the 85 % line. |
| The LCL and UCL lines | The lower and upper control limits: the range within which flow time normally varies. |
| The LNPL and UNPL lines | The lower and upper natural process limits. An issue beyond them deserves a look at its cause. |
| The Average line | The mean flow time, if the Average option is on. |
| The legend | Each element of the chart, with its value in days for the lines. |
| The navigation bar | Above the chart, an overview of the whole period. |
| Multiple selection | Above the chart, the switch that lets you list the issues of several dots at once. |
| The distribution type | Below the chart, the shape of the flow time distribution, which tells whether its variability is under control. |
| The Filters panel | On the left: Period, Begin Step, End Step, Blocked time, Group by, then the issue filters and Average. The ‹ arrow collapses the panel. |

## What you can do {#ce-que-vous-pouvez-faire}

The actions common to all charts (filter, show the table, ask Alice for an analysis) are described in [2.5 The charts](./produit-graphiques.md). The filters are those of the [Flow Time Histogram](./graphique-histogramme-temps-flux.md#ce-que-vous-pouvez-faire) (Period, Begin and End Step, Blocked time, Group by, issue filters, Average). The list of issues and the detailed view of an issue work as in the [Throughput Run](./graphique-suivi-debit.md#ce-que-vous-pouvez-faire). Specific to this chart:

- **Read the detail of a dot**: hover over it to see its completion date and its flow time.
- **Hide an element**: click its name in the legend, for example a Group by group; click again to show it.
- **Zoom in on part of the period**: drag the handles of the navigation bar.
- **List the issues of a dot**: click it. The list opens on the right with the issues completed that day with this flow time.
- **See the detail of an issue**: click an issue in the list. Its detailed view gives its times, its efficiency and its path step by step; the Open the issue in Jira button opens it in Jira.
- **List the issues of several dots**: turn on Multiple selection, then Shift + click other dots.
- **Understand the distribution type**: click the ⓘ next to it. A window explains its impacts and the recommended actions.
- **Export the chart**: the … button exports it as an image (Image) or as data (Data), or prints it (Print); the icon next to it shows it full screen.

## How to read it {#comment-le-lire}

Read the scatterplot in four steps:

1. **The lines**: the 50 % line gives the median flow time, the 85 % line a lead time met by about 85 % of the issues. That is the one to announce, rather than the average, pulled up by the long issues.
2. **The density**: most dots pack at the bottom of the chart. The lower and narrower this band, the shorter and more predictable the lead times.
3. **The high dots**: an isolated dot above UNPL or UCL is an issue that waited, was blocked or was forgotten. Its position on the time axis tells when it was completed: open it.
4. **The trend**: follow the cloud from left to right. If it rises or spreads, lead times are getting worse; if it goes down or tightens, they are improving. A sharp break at a date often matches a change in the team or in the way it works.

Columns of dots at the same date show several issues completed on the same day: the end of a sprint, a release, or old issues closed in a clean-up.

## Use cases {#cas-dusage}

| Situation | What the chart shows | What you conclude |
| --- | --- | --- |
| A customer asks how long their request will take once started. | An 85 % line at 20 days, and recent dots spread like the older ones. | Announce 20 days with 85 % confidence: the lead time still holds over the recent period. |
| The team changed the way it works two months ago. | Since that date, the dots are clearly lower and tighter. | The change shortens lead times: narrow the period to after the change to recompute the lines before revising commitments. |
| A few very long issues distort the announced lead times. | A handful of dots above UNPL, at scattered dates. | Isolated cases: open these dots, look for what held them up and discuss them in the retrospective. |
| Many old issues appear completed on the same day. | A column of high dots at a single date. | A clean-up, not real flow: exclude it with the period or the filters before relying on the percentiles. |

## Signals to watch {#signaux-a-surveiller}

| Signal | What it may indicate |
| --- | --- |
| A cloud that rises over time | Bigger issues, more waiting, too much work in progress or less capacity. |
| A cloud that spreads over time | Less and less predictable lead times: more varied issue sizes, irregular waiting between steps. |
| Isolated dots beyond UNPL or UCL | An exceptional event: a long blocker, an external dependency, a forgotten issue. |
| A column of dots at the same date | Issues closed in a batch: end of a sprint, grouped release, backlog clean-up. |
| Many dots at 0 days | Issues updated after the fact or closed without going through the flow. |
| Two distinct bands of dots | Two kinds of work mixed together: two issue types, two teams, or a fast path and a slow path. Group by helps to separate them. |
| A sharp break at a date | A change in the team, in the flow or in the way issues are updated. |

## Alice’s analysis {#lanalyse-dalice}

On this chart, Alice produces a report in several parts: a synthesis, how flow times evolve over time, the atypical issues, a lead time to announce, the risks identified, recommendations ranked by priority, retro questions and the analysis limits.

The report can be downloaded as HTML or PDF.

**How to use it.** Start from the synthesis and the recommended lead time, then compare how the cloud evolves with the [Signals to watch](#signaux-a-surveiller) table. Open the atypical dots to see their issues, and decide with the team whether these are isolated cases or a trend. The retro questions are a good starting point for that discussion.

## Good to know {#bon-a-savoir}

- The scatterplot keeps the order in time, the histogram does not. To read the shape of the flow time distribution, open the [Flow Time Histogram](./graphique-histogramme-temps-flux.md).
- Only completed issues are counted. An issue in progress for a long time does not appear yet: follow it with the Aging chart.
- Flow times are counted in working days, according to the product calendar: see [2.9 Product settings](./produit-reglages.md).
- Several issues completed on the same day with the same flow time form a single dot: click it to list them.
- Alice analyzes the last 3 months at most: if the chart period is longer, a note says so at the top of the report. Her figures may therefore differ from the lines of the chart.
- The values offered when the chart opens (period, steps, filters) come from the product default settings: see [2.9 Product settings — Default Settings](./produit-reglages.md#reglages-par-defaut).

## See also {#voir-aussi}

[2.5 The charts](./produit-graphiques.md) · [2.5.3 Flow Time Histogram](./graphique-histogramme-temps-flux.md) · [2.4 The dashboards](./produit-tableaux-de-bord.md) — Flow Time card · [2.6 The issues list](./produit-liste-tickets.md) · [2.9 Product settings — Default Settings](./produit-reglages.md#reglages-par-defaut)
