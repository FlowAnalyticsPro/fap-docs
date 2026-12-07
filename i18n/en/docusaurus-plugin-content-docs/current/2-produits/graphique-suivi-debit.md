---
id: graphique-suivi-debit
slug: /graphique-suivi-debit
title: "2.5.1 Throughput Run"
sidebar_label: "2.5.1 Throughput Run"
sidebar_position: 5.01
guide_version: "8.1"
video: gXUyozmQlkQ
---

## What this chart is for {#a-quoi-sert-ce-graphique}

The Throughput Run shows how many issues the team completes in each period: every week, every 2 weeks, every month… It answers two questions: at what pace do we deliver, and is that pace stable?

It is the reference chart to talk about delivery without estimates. Past throughput is also the raw material of the forecast: the more regular it is, the more reliable the forecast.

## Who it is for {#pour-qui}

- **Scrum Master, agile coach**: follow how regular the pace is, spot breaks and discuss them in the retrospective.
- **Product Owner, delivery manager**: know what the team usually completes before committing to a scope or a date.
- **Manager**: see the effect of a change (team composition, organization, tooling) on delivery.

## How to get there {#comment-y-acceder}

Product header › Charts › Throughput Run.

## What you see {#ce-que-vous-voyez}

<figure>

![The Throughput Run, weekly cycle](/img/fiches/graphique-suivi-debit/en/figure-26.png)

<figcaption>Figure 26 – The Throughput Run, weekly cycle</figcaption>
</figure>

| Element | What it shows |
| --- | --- |
| The bars | The number of issues completed in each period. Each bar is split according to the Group by choice. |
| The Average line | The cumulative average: the average throughput per period since the first period displayed. It settles as periods are added. |
| The 25 %, 50 %, 75 %, 85 % and 98 % lines | The throughput percentiles, with their value in issues: 85 % of the periods delivered at most the value of the 85 % line. |
| The LCL and UCL lines | The lower and upper control limits: the range within which throughput normally varies. |
| The LNPL and UNPL lines | The lower and upper natural process limits. A period beyond them deserves a look at its cause. |
| The legend | Each element of the chart, with its value in issues for the lines. |
| The navigation bar | Above the chart, an overview of the whole period. |
| Multiple selection | Above the chart, the switch that lets you list the issues of several periods at once. |
| The distribution type | Below the chart, the shape of the throughput distribution, which tells whether its variability is under control. |
| The Filters panel | On the left: Period, Cycle, Throughput by, Step or Status, Group by, then the issue filters. The ‹ arrow collapses the panel. |

## What you can do {#ce-que-vous-pouvez-faire}

The actions common to all charts (filter, show the table, see the detail of an issue, ask Alice for an analysis) are described in [2.5 The charts](./produit-graphiques.md). Specific to this chart:

- **Choose the period**: a preset period, All, or Custom… to pick the dates.
- **Choose the cycle**, that is the length of each bar: Daily, Weekly, Every 2 weeks, Every 3 weeks, Monthly or Yearly.
- **Choose what counts as done** with Throughput by:
  - **Step**: an issue counts when it reaches the step chosen in the Step list;
  - **Status**: an issue counts when it reaches the category chosen in the Status list: To Do, In Progress or Done.
- **Split the bars** with Group by: issue type, priority, resolution, feature, version, class of service or label, and component depending on the product.
- **Filter the issues**: type, priority, resolution, feature, version, class of service, label and story points, and component or sprint depending on the product, then Apply. Reset filters goes back to the default values.
- **Read the detail of a bar**: hover over it to see its number of issues per group and the cumulative average at that date.
- **List the issues of a period**: click a bar. The list opens on the right. You can search for an issue, filter by type, sort each column and choose the columns shown with Columns. The icons at the top of the list place it next to the chart or in a window you can move.
- **See the detail of an issue**: click an issue in the list. Its detailed view gives its lead, reaction and cycle times, its efficiency and the time spent in each step, then its planning, classification and tracking. The arrows move to the previous or next issue, and the Open the issue in Jira button opens it in Jira.
- **List the issues of several periods**: turn on Multiple selection, then Shift + click other bars. The list shows the number of periods selected and groups the issues by period.
- **Understand the distribution type**: click the ⓘ next to it. A window explains its impacts and the recommended actions.
- **Export the chart**: the … button exports it as an image (Image) or as data (Data), or prints it (Print); the icon next to it shows it full screen.

<figure>

![The issues of two selected weeks](/img/fiches/graphique-suivi-debit/en/figure-27.png)

<figcaption>Figure 27 – The issues of two selected weeks</figcaption>
</figure>

<figure>

![The detailed view of an issue](/img/fiches/graphique-suivi-debit/en/figure-29.png)

<figcaption>Figure 29 – The detailed view of an issue</figcaption>
</figure>

## How to read it {#comment-le-lire}

Read the chart from left to right, in four steps:

1. **The level**: the 50 % line gives the usual throughput of the team, the Average line its trend.
2. **The regularity**: do most bars stay between the 25 % and 85 % lines? The narrower the gap between these two lines, the more predictable the pace.
3. **The exceptions**: a bar beyond the limits (UNPL, UCL) or at zero is not an ordinary variation. Look for its cause before drawing a trend from it.
4. **The composition**: with Group by, look at what fills the bars and how that composition changes.

Compare comparable periods: the last period is often incomplete, since it is still running.

## Use cases {#cas-dusage}

| Situation | What the chart shows | What you conclude |
| --- | --- | --- |
| The Product Owner prepares a release and must announce what will fit in the next quarter. | A weekly throughput mostly between 3 and 12 issues, with a median of 6. | Commit to the low end of the range, and confirm the date with [the forecast](./produit-prevision.md) rather than with the average. |
| Two weeks in September clearly exceed the others. | Two bars at 17 and 19 issues, above the UNPL limit (16). | Select them with Multiple selection to see their issues: a mass closure or a backlog clean-up does not reflect the real pace. |
| The team limited its work in progress two months ago. | The bars of the last weeks are more regular, and the average settles. | The change pays off: keep it, and review it in the retrospective in a few weeks. |
| Stakeholders feel that “the team delivers fewer features”. | A stable throughput, but bars filled mostly with technical work, with fewer and fewer features. | The topic is not speed but the nature of the work: discuss it with the Product Owner. |

## Signals to watch {#signaux-a-surveiller}

| Signal | What it may indicate |
| --- | --- |
| Very irregular bars, a wide gap between 25 % and 85 % | Work delivered in batches (end of sprint, grouped release), issues of very different sizes, too much work in progress. |
| A bar beyond UNPL or UCL | An exceptional event: mass closure, backlog clean-up, catching up on old issues. |
| One or more periods at zero | An interruption (holidays, release freeze), a blockage, or issues that do not reach the chosen step. |
| An average that drops period after period | A lasting drop in capacity, more invisible work (support, incidents), or bigger issues. |
| A growing share of bugs | Quality debt taking the place of planned work. |
| A share of features shrinking in favor of technical work | Technical work that delays the value delivered to users. |
| A sudden rise in throughput with no change in the team | Issues split more finely, or a workflow change: check the settings before concluding. |

## Alice’s analysis {#lanalyse-dalice}

On this chart, Alice produces a report in several parts:

- **Executive summary**: the usual throughput, its trend and the main point to remember.
- **Throughput profile**: the typical throughput (P50), the interquartile range (P25 – P75), the range and the cycle-to-cycle volatility.
- **Predictability**: a verdict, the committable capacity (P85), the ceiling (P98) and the P85 / P50 dispersion ratio.
- **Statistical stability (Wheeler)**: a verdict and the cycles beyond the limits, with their possible causes.
- **Trend**: the direction, from the cumulative average of the first and last cycle.
- **Throughput composition**: the dominant issue type, the share of bugs and how it changes.
- **Identified risks**, **Recommendations** ranked by priority, **Questions for retrospective** and **Analysis limits**.

The report can be downloaded as an HTML or PDF file.

<figure>

![Alice’s analysis of the Throughput Run](/img/fiches/graphique-suivi-debit/en/figure-28.png)

<figcaption>Figure 28 – Alice’s analysis of the Throughput Run</figcaption>
</figure>

**Example.** The chart of figure 26 covers the whole year, but no issue has been completed since July. Alice limits her analysis to the last 3 months, that is 14 weeks: she notes zero throughput over the whole period and finds predictability impossible to assess. She sees two risks, a blocked flow or an end step that does not match the real end of the work, and recommends first checking the workflow mapping, then the issue filters and scope. For an analysis of the usual pace, choose a period in which the team delivered.

**How to use it.** Start from the verdicts and the cycles flagged, and compare them with the [Signals to watch](#signaux-a-surveiller) table. Open the bars concerned to see their issues, then decide with the team whether it is a one-off event or a lasting pattern. The questions for the retrospective are a good starting point for that discussion.

## Good to know {#bon-a-savoir}

- Throughput counts issues, not points or days: a big issue and a small one count the same. Issues of comparable size make throughput more meaningful.
- Alice analyzes at most the last 3 months: if the period of the chart is longer, a note says so at the top of the report. Her figures may therefore differ from the lines of the chart.
- The values offered when the chart opens (period, cycle, step, filters) come from the default settings of the product: see [2.9 Product settings — Default Settings](./produit-reglages.md#reglages-par-defaut).
- The Throughput card of the dashboard and this chart do not measure exactly the same thing: the card covers the computation period of the product, the chart its own period and step. Do not try to make them match.
- In Table mode, each column is a period: the throughput, its breakdown according to Group by and the cumulative average.

## See also {#voir-aussi}

[2.5 The charts](./produit-graphiques.md) · [2.5.2 Throughput Histogram](./graphique-histogramme-debit.md) · [2.4 The dashboards](./produit-tableaux-de-bord.md) — Throughput card · [2.7 The forecast](./produit-prevision.md) · [2.9 Product settings — Default Settings](./produit-reglages.md#reglages-par-defaut)
