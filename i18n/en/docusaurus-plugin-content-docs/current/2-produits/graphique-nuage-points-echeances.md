---
id: graphique-nuage-points-echeances
slug: /graphique-nuage-points-echeances
title: "2.5.15 Due Date Scatterplot"
sidebar_label: "2.5.15 Due Date Scatterplot"
sidebar_position: 5.15
guide_version: "8.1"
video: 8VntBmRwwLk
---

## What this chart is for {#a-quoi-sert-ce-graphique}

The Due Date Scatterplot compares, for the finished issues, the promised date and the end date. It answers two questions: are due dates met, and by how many days does the team miss them, late or early?

It also helps you judge the due dates themselves: dates all set on the same day, or met two months early, say a lot about the way they are chosen.

It says nothing about how long the work takes: an issue can be very long and still finish on time. For lead times, open the [Flow Time Scatterplot](./graphique-nuage-points-temps-flux.md), which places each issue at its end date. To see delays coming on the issues still in progress, open the [Aging](./graphique-vieillissement.md) chart.

## Who it is for {#pour-qui}

- **Product Owner, delivery manager**: know what share of the commitments is met, and what margin to announce for the next ones.
- **Team, Scrum Master, agile coach**: find the issues delivered late, look for their common cause and discuss it in the retrospective.
- **Manager**: check that the promised dates rest on what the team can do, and not only on the calendar.

## How to get there {#comment-y-acceder}

Product header › Charts › Due Date Scatterplot.

## What you see {#ce-que-vous-voyez}

<figure>

![The Due Date Scatterplot over the whole period, with the details of an issue finished 98 days late](/img/fiches/graphique-nuage-points-echeances/en/figure-90.png)

<figcaption>Figure 90 – The Due Date Scatterplot</figcaption>
</figure>

| Element | What it shows |
| --- | --- |
| The dots | The due date on the horizontal axis, the gap in working days between the due date and the end of the issue on the vertical axis. Above zero, the issue finished late; below, early. Issues with the same due date and the same gap share a single dot. |
| The colors | Green: early. Yellow: on the day itself. Orange: a few days late. Red: a longer delay. |
| The 25 %, 50 %, 75 %, 85 % and 98 % lines | The percentiles of the gap, with their value in days: 85 % of the issues finished with at most the gap of the 85 % line. |
| The LCL and UCL lines | The lower and upper control limits: the range within which the gap normally varies. |
| The LNPL and UNPL lines | The lower and upper natural process limits. A delay beyond the upper limit deserves a look at its cause. |
| The legend | Each element of the chart, with its value in days for the lines. |
| The navigation bar | Above the chart, an overview of the whole period. |
| Multiple selection | Above the chart, the switch that lets you list the issues of several dots at once. |
| The Filters panel | On the left: Period and Blocked, then the issue filters. The ‹ arrow collapses the panel. |

## What you can do {#ce-que-vous-pouvez-faire}

The actions common to all charts (filter, show the table, ask Alice for an analysis) are described in [2.5 The charts](./produit-graphiques.md). The list of issues and the detailed view of an issue work as in the [Throughput Run](./graphique-suivi-debit.md#ce-que-vous-pouvez-faire). Specific to this chart:

- **Choose the period**: a preset period, from 1 week ago to 6 months ago, All, or Custom… to choose the dates.
- **Isolate the blocked issues**: in Blocked, choose Yes to keep only the blocked issues, No to leave them out, All to go back to the full set. Compare the two scatterplots to see whether blockers explain the delays.
- **Read the details of a dot**: hover over it to see its due date, its gap, late (“behind”) or early, and its issues.
- **Zoom in on part of the period**: drag the handles of the navigation bar, or the mouse over the chart; the − button goes back to the whole period.
- **List the issues of a dot**: click it. The list opens on the right, under the date and the gap of the dot. For each issue, it gives the due date deviation, the due date and the end date; Columns adds others, such as the cycle time, the lead time, the flag or the feature. The Bug, Story and Task tags, with their number, filter the list in one click.
- **Detach the list**: show it in a floating window, which you can move, enlarge or minimize, to keep the whole chart in view.
- **List the issues of several dots**: turn on Multiple selection, or use Shift + click. The list shows the number of points selected and groups the issues by date and by gap.
- **See the details of an issue**: click an issue in the list. Its detailed view recalls its due date and its gap, for example “30-Jun-2026 (+7 d)”; the arrows go to the previous or next issue, and the Open the issue in Jira button opens it in Jira.
- **Export the chart**: the … button exports it as an image (PNG, JPG, SVG or PDF) or as data (JSON, CSV, XLSX, HTML or PDF), or prints it (Print); the icon next to it shows it in full screen.

The settings of the Filters panel apply with the Apply button; Reset Filters goes back to the default values.

<figure>

![The issue of a dot, 98 days late, in a floating window above the chart](/img/fiches/graphique-nuage-points-echeances/en/figure-91.png)

<figcaption>Figure 91 – The issue of a dot, in a floating window</figcaption>
</figure>

<figure>

![The eleven issues of five selected dots, grouped by date and by gap](/img/fiches/graphique-nuage-points-echeances/en/figure-92.png)

<figcaption>Figure 92 – The issues of five selected dots</figcaption>
</figure>

<figure>

![The detailed view of an issue, with the tooltip of the Open the issue in Jira button](/img/fiches/graphique-nuage-points-echeances/en/figure-93.png)

<figcaption>Figure 93 – The detailed view of an issue</figcaption>
</figure>

## How to read it {#comment-le-lire}

Read the chart in four steps:

1. **The zero line**: everything above it is late. Then look for the first percentile line that sits above it: it says what share of the commitments is met, and by how much the others overrun.
2. **The dots at the top**: these are the longest delays. Beyond the UNPL line, the delay is out of the ordinary: open these issues one by one.
3. **The dots at the bottom**: finishing very early is not always good news. The due date may have been set too far away.
4. **The spread of the dates**: scattered dots show due dates set issue by issue; a few crowded columns show milestone dates.

Take figure 90. The 75 % line is at zero and the 85 % line at 3 days: three issues out of four meet their due date, and 85 % finish no later than 3 working days after it. The team therefore meets most of its dates.

Almost all the dots line up on three dates: June 30, September 30 and December 31. The due dates are ends of quarters, not dates worked out for each issue. This also explains the very early finishes: on September 30, a single dot, 53 days early, groups 17 issues.

Finally, look at the delays. Nine issues due on September 30 finished with the same delay, 22 working days: they came out together, and their cause is probably shared. By contrast, the dot at the very top, at 98 days, stands alone: its explanation is specific to that issue.

The chart says by how much the due date is missed, not why. Open the detailed view of the issues to see where they waited.

## Use cases {#cas-dusage}

| Situation | What the chart shows | What you conclude |
| --- | --- | --- |
| You have to announce a date to a customer. | The 85 % line is at 3 days. | In 85 % of cases, the issue finishes no later than 3 working days after the date: announce this margin, or bring the internal due date forward. |
| Management thinks the team is always late. | The 75 % line is at zero, and the delays come from a few high dots. | Most dates are met: deal with the exceptions rather than change the whole organization. |
| Several issues are delivered late on the same day. | A single dot above zero groups many issues. | A common cause: a postponed release or a pending validation. List these issues to find it. |
| You want to know whether blockers make the team miss its due dates. | With Blocked set to Yes, the dots move clearly up. | Blockers cost commitments: remove them earlier, or allow for them in the dates. |
| You are preparing the due dates of the next quarter. | The dots form a column at the end of the quarter, with very early finishes. | The dates follow the calendar: set them from the flow times observed, and spread them out. |

## Signals to watch {#signaux-a-surveiller}

| Signal | What it may indicate |
| --- | --- |
| Delays that grow from one due date to the next | Dates that are less and less realistic, or a flow that slows down. |
| Many issues finished very early | Due dates set with too much margin: they no longer help choose priorities. |
| All the dots on a few dates | Administrative due dates, at the end of a month or a quarter, and a risk of congestion on those dates. |
| Many issues with the same gap | A batch delivery: the issues waited for the same release or the same validation. |
| An isolated dot above the UNPL line | An unusual delay, with its own cause: a long blocker, a dependency, a forgotten issue or a due date never updated. |
| The 50 % line above zero | More than one issue in two is late: due dates are no longer credible. |
| Very few dots | Few issues have a due date in Jira: do not draw conclusions for the whole team. |

## Alice’s analysis {#lanalyse-dalice}

On this chart, Alice assesses whether commitments are met: the share of issues on time, the dates that concentrate the delays and the way due dates are set. The top of the report recalls the period, the issue types and the filters. If the period of the chart is longer, a note says that the analysis is limited to the last 3 months. The report includes:

- **Synthesis**: the share of due dates met, the most critical date and the main point to remember.
- **On-time rate**: a verdict, the issues on time and late, the average and maximum delay, the average advance, and the gap with the 85 % target, converted into a number of issues to recover.
- **Analysis by due date**: for each date, the number of issues, the share on time and the list of the issues with their gap. A date that groups many of them is flagged as a milestone.
- **Late issues — detail**: each late issue, with its severity, and whether it is isolated or beyond the UNPL line.
- **Temporal trend**: how the on-time rate changes from one due date to the next.
- **Identified risks**, with their likelihood and impact, **Recommendations**, sorted by priority, **Retro questions** and **Analysis limits**.

The report can be downloaded as HTML or PDF.

<figure>

![Alice’s analysis of the Due Date Scatterplot, with the on-time rate and the analysis by due date](/img/fiches/graphique-nuage-points-echeances/en/figure-94.png)

<figcaption>Figure 94 – Alice’s analysis of the Due Date Scatterplot</figcaption>
</figure>

**Example.** Over the last 3 months of the chart in figure 90, Alice finds the punctuality insufficient: 67.2 % of the issues are on time, 41 out of 61, with an average delay of 23.4 days. The rate goes from 54.8 % for the September 30 due date to 100 % for the December 31 one: the trend is improving. She identifies three risks, including the concentration of 42 issues on a single date, and recommends separating commitments from the ends of quarters. For the retrospective, she asks why nine issues finished exactly 22 days late together.

**How to use it.** Start from the analysis by due date, then find the same columns on the chart. Check the totals before quoting them: in the example, Alice announces 20 late issues, but her table lists 22, which brings the on-time rate down to 63.9 %. For September 30 alone, her table lists 21 late issues out of 42, so 50 % on time and not 54.8 %. The verdict can also vary within the report: punctuality is “acceptable” in the synthesis and “insufficient” in the on-time rate. In the analysis by due date, early finishes also carry the + sign: the color tells them apart, green for early, orange or red for late. Finally, compare the report with the [Signals to watch](#signaux-a-surveiller) table, and discuss it with the team using the retro questions.

## Good to know {#bon-a-savoir}

- Only the issues that have a due date in Jira appear.
- The gap is counted in working days: 59 days late on September 30 lead to December 23, that is 84 calendar days.
- The chart follows the due date, not the end date: an issue finished in December appears in June if it was promised for June.
- The colors follow different thresholds on the chart and in the list: a 7-day delay is orange on one, red in the other. Rely on the gap in days.
- The UNPL limit depends on the period: 65 days in figure 90, 58 in Alice’s analysis, limited to 3 months. The same issue can therefore be out of the ordinary in one and not in the other.
- In Table mode, each column is a dot: the date, the days from the due date and the number of issues.
- The values proposed when the chart opens come from the default settings of the product: see [2.9 Product settings — Default Settings](./produit-reglages.md#reglages-par-defaut).

## See also {#voir-aussi}

[2.5 The charts](./produit-graphiques.md) · [2.5.16 Due Date Histogram](./graphique-histogramme-echeances.md) · [2.5.4 Flow Time Scatterplot](./graphique-nuage-points-temps-flux.md) · [2.5.10 Aging](./graphique-vieillissement.md) · [2.5.8 Flow Time Breakdown](./graphique-flux-par-etape.md) · [2.5.1 Throughput Run](./graphique-suivi-debit.md) · [2.6 The issues list](./produit-liste-tickets.md) · [2.9 Product settings — Default Settings](./produit-reglages.md#reglages-par-defaut)
