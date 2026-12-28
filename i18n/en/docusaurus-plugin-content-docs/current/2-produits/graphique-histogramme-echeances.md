---
id: graphique-histogramme-echeances
slug: /graphique-histogramme-echeances
title: "2.5.16 Due Date Histogram"
sidebar_label: "2.5.16 Due Date Histogram"
sidebar_position: 5.16
guide_version: "8.1"
video: CGBUMSs9sO0
---

## What this chart is for {#a-quoi-sert-ce-graphique}

The Due Date Histogram shows how the gaps between the promised date and the end date are spread: how many issues are 5 days early, how many are on time, how many are 3 or 22 days late. It answers two questions: what share of the due dates is met, and by how many days does the team usually miss them?

It complements the [Due Date Scatterplot](./graphique-nuage-points-echeances.md), which places each gap at its due date. The histogram leaves the date out and adds up the issues with the same gap, whatever their due date. You see the shape of the distribution at a glance: where the issues concentrate, how far the tail of delays goes, and which gap comes back often. To know which due date was missed, go back to the scatterplot.

It also counts the issues that are still open, whereas the scatterplot only covers finished issues. For an open issue, the gap is measured up to today: a negative gap is the time left, not an early finish. To judge only the due dates already settled, keep only the done steps in the Step(s) filter.

## Who it is for {#pour-qui}

- **Product Owner, delivery manager**: know what margin to add to a date before announcing it.
- **Team, Scrum Master, agile coach**: spot the delays that come back, open the issues concerned and discuss them in the retrospective.
- **Manager**: check that due dates are realistic, neither too tight nor set months ahead.

## How to get there {#comment-y-acceder}

Product header › Charts › Due Date Histogram.

## What you see {#ce-que-vous-voyez}

<figure>

![The Due Date Histogram over the whole period, with the details of the bar at −3 days: 28 issues](/img/fiches/graphique-histogramme-echeances/en/figure-95.png)

<figcaption>Figure 95 – The Due Date Histogram</figcaption>
</figure>

| Element | What it shows |
| --- | --- |
| The bars | One bar per gap, in working days (horizontal axis, Due date deviation): its height is the number of issues with that gap (vertical axis, Issues), repeated above it. Left of zero, the issues are early; right of zero, late. |
| The colors | Green: early. Yellow: on the day itself. Orange: a few days late. Red: a longer delay. These are the colors of the Due Date Scatterplot. |
| The 25 %, 50 %, 75 %, 85 % and 98 % lines | The percentiles of the gap: 85 % of the issues have at most the gap of the 85 % line. The value in days is not written: read it on the horizontal axis. |
| The navigation bar | Above the chart, an overview of all the gaps. |
| Multiple selection | Above the chart, the switch that lets you list the issues of several bars at once. |
| The Filters panel | On the left: Period, Step(s) and Blocked, then the issue filters. The ‹ arrow collapses the panel. |

## What you can do {#ce-que-vous-pouvez-faire}

The actions common to all charts (filter, show the table, ask Alice for an analysis) are described in [2.5 The charts](./produit-graphiques.md). The list of issues and the detailed view of an issue work as in the [Throughput Run](./graphique-suivi-debit.md#ce-que-vous-pouvez-faire). Specific to this chart:

- **Choose the period**: a preset period, from 1 week ago to 6 months ago, All, or Custom… to choose the dates.
- **Choose the steps** with Step(s): only the issues that are in the chosen steps are counted. All and None, above the list, select or clear everything in one click. Keep only the done steps to measure the due dates met, or only the others to see where the open issues stand.
- **Isolate the blocked issues** with Blocked, to see whether they weigh on the delays.
- **Read the details of a bar**: hover over it. The gap appears on the axis, the number of issues in a bubble.
- **Zoom in on a range of gaps**: drag the handles of the navigation bar, or the mouse over the chart; the − button goes back to the whole chart.
- **List the issues of a bar**: click it. The list opens on the right, under the gap of the bar and the number of issues. For each issue, it gives the due date deviation and the due date; Columns adds others, such as the issue type, the end date, the cycle time or the flag. The Bug, Story and Task tags, with their number, filter the list in one click.
- **Detach the list**: show it in a floating window, which you can move, enlarge or minimize. It stays open when you click another bar.
- **List the issues of several bars**: turn on Multiple selection, or use Shift + click. The list shows the number of columns selected and groups the issues by gap.
- **See the details of an issue**: click an issue in the list. Its detailed view recalls its due date and its gap; the arrows go to the previous or next issue, and the Open the issue in Jira button opens it in Jira.
- **Export the chart**: the … button exports it as an image (PNG, JPG, SVG or PDF) or as data (JSON, CSV, XLSX, HTML or PDF), or prints it (Print); the icon next to it shows it in full screen.

The settings of the Filters panel apply with the Apply button; Reset Filters goes back to the default values.

<figure>

![The list of the 28 issues of a bar, 3 days before their due date, in a floating window above the chart](/img/fiches/graphique-histogramme-echeances/en/figure-96.png)

<figcaption>Figure 96 – The issues of a bar, in a floating window</figcaption>
</figure>

<figure>

![The twelve issues of four selected bars, grouped by gap](/img/fiches/graphique-histogramme-echeances/en/figure-97.png)

<figcaption>Figure 97 – The issues of four selected bars</figcaption>
</figure>

<figure>

![The detailed view of an issue, with the tooltip of the Open the issue in Jira button](/img/fiches/graphique-histogramme-echeances/en/figure-98.png)

<figcaption>Figure 98 – The detailed view of an issue</figcaption>
</figure>

## How to read it {#comment-le-lire}

Read the histogram in four steps:

1. **The zero**: compare what is on the left, early, with what is on the right, late. The first percentile line to the right of zero says what share of the issues overruns little, and by how much.
2. **The peaks**: the highest bar gives the most frequent gap. First check whether it is made of finished issues or of open issues whose due date is close.
3. **The tail on the right**: the isolated red bars are the longest delays. They often count a single issue: open them one by one.
4. **The tail on the left**: issues finished weeks early show due dates set too far away.

Take figure 95, on December 28. It counts 180 issues: 130 to the left of zero, 13 on the day itself and 37 late, so almost four issues out of five on time or early. The 75 % line is at zero and the 85 % line at 3 days, as on the Due Date Scatterplot.

The highest bar, 28 issues at −3 days, does not show a team that finishes three days early. December 31 is three working days after December 28: these are mostly issues still open, to be finished before the end of the year. Figure 96 shows it: the first issues of the list have no cycle time yet. Remove the Ready step in Step(s) and the bar drops to 20 issues: 8 of them had not even been started.

On the right, 17 delays do not exceed 7 days, but 20 range from 13 to 126 days. Nine issues have exactly the same delay, 22 days, on the same September 30 due date: they came out together, and their cause is probably shared. The last bar, at 126 days, does not exist on the scatterplot: it is an issue promised for June 30 and still open. Its delay grows every day.

Finally, on the left, 17 issues are 53 days early. Such a gap says more about the due date than about the work: it was probably set at the end of a quarter, regardless of how long the issues take.

## Use cases {#cas-dusage}

| Situation | What the chart shows | What you conclude |
| --- | --- | --- |
| You want to know what margin to add to the dates you announce. | On the done steps, the 85 % line is at 3 days. | With a margin of 3 working days, 85 % of the due dates would have been met. |
| You want to know whether delays are small or serious. | Orange bars packed against zero, and a few red bars far to the right. | Two different problems: a slight, common overrun, and isolated cases to deal with one by one. |
| The same delay comes back often. | A red bar clearly higher than its neighbors. | A batch delivery or a shared wait: list these issues and compare their steps. |
| The end of the quarter is close. | With only the steps not done, a high bar just to the left of zero. | This is the work to finish in the coming days: if the team does not usually finish that much, renegotiate dates now. |
| Promised issues seem forgotten. | With only the steps not done, bars far to the right. | Due dates passed on open issues: finish them, change their date or drop them. |

## Signals to watch {#signaux-a-surveiller}

| Signal | What it may indicate |
| --- | --- |
| A long tail on the right | Blockers, dependencies, or open issues whose due date nobody has reviewed. |
| A second peak on the late side | A cause that comes back: a postponed release, a pending validation. |
| A long tail on the left | Due dates set with too much margin, or issues brought forward regardless of their date. |
| A very high bar just before zero | Many issues due on the same date, all to be finished at the same time. |
| The 50 % line to the right of zero | More than one issue in two is late: due dates are no longer credible. |
| A wide gap between the 85 % and 98 % lines | Rare but very long delays: a margin is not enough, they need separate treatment. |
| Very few bars | Few issues have a due date in Jira: do not draw conclusions for the whole team. |

## Alice’s analysis {#lanalyse-dalice}

On this chart, Alice describes the shape of the distribution: where the issues cluster, which gaps are missing and whether the due dates are well calibrated. The top of the report recalls the period, the issue types and the filters. If the period of the chart is longer, a note says that the analysis is limited to the last 3 months. The report includes:

- **Synthesis**: the share of issues on time, the median gap and the main point to remember.
- **Deviation distribution**: the list of the gaps with their number of issues, the groups of values (Identified clusters) and the empty ranges (Gaps in the distribution).
- **Percentile analysis**: the P25, P50, P75, P85 and P98 values, their interpretation, and the issues beyond the P98.
- **Due date calibration**: a verdict on the way dates are set, the number of issues finished more than 20 days early and the basis suggested for a commitment (Late SLE basis, at the P85).
- **Identified risks**, with their likelihood and impact, **Retro questions** and **Analysis limits**. In the example below, the report contains no recommendations.

The report can be downloaded as HTML or PDF.

<figure>

![Alice’s analysis of the Due Date Histogram, with the distribution of the gaps, the clusters and the empty ranges](/img/fiches/graphique-histogramme-echeances/en/figure-99.png)

<figcaption>Figure 99 – Alice’s analysis of the Due Date Histogram</figcaption>
</figure>

**Example.** Over the last 3 months of the chart in figure 95, Alice announces 88 issues, 73.86 % of them on time, with a median gap of −3 days. She identifies four clusters: the issues 3 to 7 days early, those finished on the day itself, a group around 22 days late and the very early finishes. She finds the calibration of the dates mixed and identifies three risks, including commitments that are not reliable. For the retrospective, she asks what caused the nine issues of the 22-day cluster to slip by the same duration.

**How to use it.** Start from the clusters, then open the matching bars on the chart. Check the figures before quoting them, because in the example the report mixes two periods:

- The synthesis and the clusters cover 88 issues, but the list of the gaps adds up to 180: that is the whole period of the chart. The cluster of very early finishes, for instance, announces 10 issues where the list has 59.
- The values of the percentile table also cover the whole period: P75 at zero and P85 at 3 days, against 2 and 22 days in the text next to it. To set a margin, read the 85 % line on the chart, with the period and the steps you choose.
- In the list of the gaps and in the table, early finishes carry the same + sign as delays. In the list, the color tells them apart: green for early, red for late.
- Some empty ranges are not empty: Alice sees one between 31 and 21 days early, although her list has 8 issues there.
- She describes the issues at −3 days as completed, although most of them are still open.

Finally, compare the report with the [Signals to watch](#signaux-a-surveiller) table, and discuss it with the team using the retro questions.

## Good to know {#bon-a-savoir}

- Only the issues that have a due date in Jira appear.
- The gap is counted in working days, as on the Due Date Scatterplot: 22 days late on September 30 lead to October 30, that is 30 calendar days.
- The Due Date Scatterplot only counts finished issues. To compare the two charts, keep only the done steps in Step(s).
- As long as open issues are counted, the chart changes every day, even if nothing moves in Jira: their gap grows by one day every working day.
- The ⓘ tooltip mentions a distribution by due dates. The axis does show the gap to the due date, not the date.
- On narrow bars, a two-digit number is cut off (“1…”): hover over the bar, zoom in or switch to Table mode to read it.
- In Table mode, each column is a gap: the days from the due date and the number of issues.
- The values proposed when the chart opens come from the default settings of the product: see [2.9 Product settings — Default Settings](./produit-reglages.md#reglages-par-defaut).

## See also {#voir-aussi}

[2.5 The charts](./produit-graphiques.md) · [2.5.15 Due Date Scatterplot](./graphique-nuage-points-echeances.md) · [2.5.3 Flow Time Histogram](./graphique-histogramme-temps-flux.md) · [2.5.10 Aging](./graphique-vieillissement.md) · [2.5.8 Flow Time Breakdown](./graphique-flux-par-etape.md) · [2.6 The issues list](./produit-liste-tickets.md) · [2.9 Product settings — Default Settings](./produit-reglages.md#reglages-par-defaut)
