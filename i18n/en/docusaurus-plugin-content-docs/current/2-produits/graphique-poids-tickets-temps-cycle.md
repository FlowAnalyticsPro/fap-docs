---
id: graphique-poids-tickets-temps-cycle
slug: /graphique-poids-tickets-temps-cycle
title: "2.5.17 Story Point vs Cycle Time"
sidebar_label: "2.5.17 Story Point vs Cycle Time"
sidebar_position: 5.17
guide_version: "8.1"
video: N4JAft9dJSQ
---

## What this chart is for {#a-quoi-sert-ce-graphique}

The Story Point vs Cycle Time chart sets the estimate of an issue, in story points, against the time it really took. It answers one question: do story point estimates help predict cycle time?

Each issue is a dot: its estimate puts it in a column, its cycle time sets its height. If estimates predict duration well, the columns rise steadily and overlap little. If the dots of one column spread from a few hours to several weeks, the estimate does not say when the issue will be done. Above the chart, FAP sums up its answer in one sentence.

When the answer is no, rely on the observed flow time: the time within which 85 % of the issues are finished, whatever their estimate. The [Flow Time Histogram](./graphique-histogramme-temps-flux.md) gives it for the steps you choose. The estimate remains useful to discuss the content of an issue, not to announce a date.

## Who it is for {#pour-qui}

- **Product Owner, delivery manager**: know whether a date can be derived from an estimate.
- **Team, Scrum Master, agile coach**: discuss estimates with facts, and open the issues whose duration is surprising.
- **Manager**: understand why a small issue can take a long time, without judging the team on its estimates.

## How to get there {#comment-y-acceder}

Product header › Charts › Story Point vs Cycle Time.

## What you see {#ce-que-vous-voyez}

<figure>

![The Story Point vs Cycle Time chart over the whole period: 186 issues, in eight story point values](/img/fiches/graphique-poids-tickets-temps-cycle/en/figure-100.png)

<figcaption>Figure 100 – The Story Point vs Cycle Time chart</figcaption>
</figure>

| Element | What it shows |
| --- | --- |
| The banner | FAP’s answer in one sentence, then its figures: the correlation (Spearman ρ) and the number of issues, the time within which 85 % of the issues finish for two values, the share of the issues that last longer than a sprint, and the SLE of the team. |
| The columns | One column per story point value (horizontal axis, Story Points), with its number of issues: “n=24”. The “low volume” label marks a column with too few issues. |
| The dots | One dot per issue, at the height of its cycle time (vertical axis, Cycle Time, in days). The color gives the type: Task, Story or Bug. Orange marks an issue blocked for at least half a day in the flow. |
| The lines of each column | Dark line: the median (P50), half of the issues took less time. Orange line: the 85th percentile (P85), with its value rounded up to the next day. Low volume columns have no lines. |
| The SLE · 85th percentile line | The time within which 85 % of all the issues finish, whatever their estimate. |
| The 1 sprint line | The length of a sprint, in working days. A dot above it lasted longer than a sprint. |
| The ▲ markers | Above a column, “▲ 2 > 50 d” means that two issues are too long to fit in the scale. |
| Scale | Up to P95 leaves out the longest issues, Every issue shows them, Logarithmic stretches the bottom of the chart. |
| Multiple selection | The switch that lets you list the issues of several values at once. |
| The Filters panel | On the left: Period, Blocked time and Highlight the blocked issues, then the issue filters. The ‹ arrow collapses the panel. |

The Table button shows the exact figures. For each story point value, a first table gives the average, minimum, maximum, median and P85 cycle time, the share of time blocked and the number of issues. A second one splits the issues by the number of sprints they lasted.

<figure>

![Table mode: the cycle times of each story point value, then the issues by number of sprints](/img/fiches/graphique-poids-tickets-temps-cycle/en/figure-101.png)

<figcaption>Figure 101 – The same data in table mode</figcaption>
</figure>

## What you can do {#ce-que-vous-pouvez-faire}

The actions common to all charts (filter, show the table, ask Alice for an analysis) are described in [2.5 The charts](./produit-graphiques.md). The list of issues and the detailed view of an issue work as in the [Throughput Run](./graphique-suivi-debit.md#ce-que-vous-pouvez-faire). Specific to this chart:

- **Choose the period**: a preset period, from 1 week ago to 6 months ago, All, or Custom… to choose the dates.
- **Change the scale**: switch to Every issue to see the longest issues, or to Logarithmic to tell the short issues apart.
- **Measure the effect of blockers** with Blocked time: Excluded removes the time spent blocked in the flow from the cycle time. A blue banner then compares the correlation with and without blocked time, and says whether blockers explain the gap. It is a projection: it changes neither the SLE, nor the forecast, nor the dashboard cards.
- **Look at the blocked time alone**: Only keeps the issues blocked at least once during their cycle time, and places each one at the height of its blocked time. Flags set in the backlog are not counted.
- **Spot the blocked issues** with Highlight the blocked issues: turn it off to give each dot the color of its type back.
- **Read a dot**: hover over it. A bubble gives the issue key, its type, its story points and its cycle time.
- **List the issues of a value**: click a dot. The list opens on the right with all the issues of the same value, from the longest to the shortest: cycle time, end date, time blocked in the flow and time excluding blocked time. Columns adds others, such as the priority, the efficiency or the lead time. The Bug, Story and Task tags, with their number, filter the list in one click. Hover over a row to find its dot on the chart.
- **Detach the list**: show it in a floating window, which you can move, enlarge or minimize.
- **Compare several values**: turn on Multiple selection, or use Shift + click. The list groups the issues by story point value.
- **See the details of an issue**: click an issue in the list. Its detailed view shows in which step the time went; the arrows go to the previous or next issue, and the Open the issue in Jira button opens it in Jira.
- **Export the chart**: the … button exports it as an image or as data, or prints it (Print); the icon next to it shows it in full screen.

The settings of the Filters panel apply with the Apply button; Reset Filters goes back to the default values.

<figure>

![The list of the 37 issues estimated at 5 story points, in a floating window above the chart](/img/fiches/graphique-poids-tickets-temps-cycle/en/figure-102.png)

<figcaption>Figure 102 – The issues of one value, in a floating window</figcaption>
</figure>

<figure>

![The 81 issues estimated at 3 and 5 story points, selected together and grouped by value](/img/fiches/graphique-poids-tickets-temps-cycle/en/figure-103.png)

<figcaption>Figure 103 – The issues of two selected values</figcaption>
</figure>

<figure>

![The detailed view of a 3 story point issue: 25 days of cycle time, 11 of them in the same step](/img/fiches/graphique-poids-tickets-temps-cycle/en/figure-104.png)

<figcaption>Figure 104 – The detailed view of an issue</figcaption>
</figure>

## How to read it {#comment-le-lire}

Read the chart in four steps:

1. **The volumes**: first look at the “n” of each column. A value with two or three issues proves nothing, one way or the other.
2. **The medians**: follow the dark lines from left to right. If they rise at each value, bigger issues generally take longer. If they rise and then fall, the order of the estimates is not the order of the durations.
3. **The overlap**: compare the heights covered by two neighboring columns. The more they overlap, the less the estimate of an issue tells you about its duration, even if the medians rise.
4. **The 85 % time**: compare the orange lines with each other, then with the SLE line. If they do not follow the order of the estimates, one rule for all issues, the SLE, is safer than one rule per value.

Take figures 100 and 101. They cover 186 issues, and FAP concludes: “Story Points poorly predict the cycle time.”

The medians rise overall, from 4.7 days for 1 point to 24.6 days for 8 points. But the order is not respected: 14.6 days for 3 points against 11.2 for 5 points, and only 19.6 days for 13 points. This is what the correlation of 0.44, called moderate, sums up: 0 would mean no link, and 1 an order perfectly respected.

The distributions overlap almost entirely. A 3-point issue took from 0.3 to 71.2 days, a 5-point issue from 0.7 to 102.3 days. The P85 of the 3-point issues, 39.5 days, is even higher than that of the 13-point issues, 34.3 days. Knowing that an issue “is a 3” or “is a 13” is therefore no reason to announce a different date.

One value is an exception: 1 point. Out of 24 issues, 22 fitted in a sprint, and 85 % finish in 9 days at most. In this team, “very small” is useful information; the shades above it are much less so. As for the values 20 and 21, with two issues each, they allow no conclusion.

Blockers do not explain the gap. With Blocked time set to Excluded, the correlation stays at 0.44: blocked time is only 8 % of the cycle time of the period. With Only, 18 issues out of 186 were blocked at least once, and their blocked time depends little on their story points.

**What to do when the answer is no?**

- **Announce an observed time**: here, 85 % of the issues finish in 33 working days or less, whatever their estimate. Follow this time with the [Flow Time Histogram](./graphique-histogramme-temps-flux.md) and the [Flow Time Evolution](./graphique-evolution-temps-flux.md).
- **Forecast in number of issues**: for a batch or a date, use [the forecast](./produit-prevision.md), which starts from the real pace of the team.
- **Split**: if only the smallest issues are predictable, split the others rather than refining their estimate.
- **Look for where the time goes**: open the long issues of each column. A waiting step often weighs more than the size of the work.

Be careful the other way round too. If durations rise with points, that does not prove that the estimate causes the duration: big issues may also depend on other teams, or wait longer for a validation. And this result holds for one team and one period: the story points of one team cannot be compared with those of another.

## Use cases {#cas-dusage}

| Situation | What the chart shows | What to conclude |
| --- | --- | --- |
| Someone asks for a date for a 5-point issue. | The 5-point issues range from 0.7 to 102.3 days. | Do not derive a date from the estimate: announce the time of the SLE, with its probability. |
| The team spends a lot of time deciding between 3 and 5 points. | The two columns overlap and their medians are reversed. | The distinction does not help to forecast: simplify the scale, or keep the discussion and drop the number. |
| You want a size limit before accepting an issue in a sprint. | 22 of the 24 1-point issues fit in a sprint, against 6 of the 20 8-point issues. | Split the 8-point issues before committing to them. |
| You think that blockers distort the estimates. | With Blocked time set to Excluded, the correlation does not move. | The gap comes from elsewhere: look at the steps and the waiting times. |
| A 2-point issue took 49.7 days. | An isolated dot at the very top of its column. | A case to understand with the team, not a reason to revise all the estimates. |

## Signals to watch {#signaux-a-surveiller}

| Signal | What it may indicate |
| --- | --- |
| Columns that overlap widely | The estimate does not predict the duration: waiting weighs more than size. |
| Medians that rise and then fall | Values that are not clearly told apart, or issues of a different nature in the same column. |
| Medians that rise steadily, with little overlap | A usable order of magnitude, to be checked from time to time. |
| A very spread-out column | Very different issues under the same estimate: open them and compare their steps. |
| Many dots above the 1 sprint line | Issues that are too big, or that wait: one sprint is not enough to finish them. |
| Many orange dots at the top of a column | Blockers that lengthen these issues: compare with Blocked time set to Excluded. |
| The “low volume” label | Too few issues to conclude: widen the period or ignore the column. |

## Alice’s analysis {#lanalyse-dalice}

On this chart, Alice compares the estimates with the durations and says whether they can be used to plan. The top of the report recalls the period, the number of issues, the estimates considered reliable, the issue types and the filters. If the period of the chart is longer, a note says that the analysis is limited to the last 3 months. The report includes:

- **Synthesis**: the link between story points and cycle time, issue by issue then on the medians, and the conclusion for planning.
- **Analysis by Story Points estimation**: for each value, its reliability, its number of issues, the median and average cycle times, the minimum and the maximum, and the spread, that is, the gap between the two.
- **Extreme outliers**: the longest issues, with a hypothesis about their cause.
- **Recommended SLE by estimation**: a time per value, with a confidence level.
- **Identified risks**, with their likelihood and impact, **Retro questions** and **Analysis limits**. In the example below, the report contains no recommendations.

The report can be downloaded as HTML or PDF.

<figure>

![Alice’s analysis: the table by story point value and the extreme outliers](/img/fiches/graphique-poids-tickets-temps-cycle/en/figure-105.png)

<figcaption>Figure 105 – Alice’s analysis of the Story Point vs Cycle Time chart</figcaption>
</figure>

**Example.** Over the last 3 months of the chart in figure 100, Alice reaches the same conclusion as FAP: story points are not a dependable predictor for a single issue. The link is weak issue by issue (0.247). It is strong on the medians (0.844), because a median hides the spread of the durations. She notes that the 3-point issues have a higher median than the 5-point issues: 21.3 days against 12. For the retrospective, she asks why.

**How to use it.** Start from the synthesis and the retro questions, then open the matching issues on the chart. Check the figures before quoting them, because in the example:

- The header announces 187 issues and 9 estimates, but the table adds up to 95, for 8 values. The synthesis does give 95: the table covers the last 3 months, whereas the chart, over the whole period, has 186 issues and 8 values.
- The header counts six reliable estimates, with at least 10 issues each. The table has only five: the 13-point value, with 8 issues, is marked “Indicative”. The 0.844 correlation therefore rests on five medians only.
- The recommended SLE is presented as a median. It is not one: for 3 points it is 34 days, whereas the median is 21.3 days.
- The Extreme outliers section announces issues of more than 100 days, but two of the three took 51.4 and 49.7 days.
- Alice suggests blockers for the 51.4-day and 108-day issues. The list of the chart gives them 0 days blocked in the flow: look for the waiting time in their steps instead.
- Her correlations cannot be compared with the one in the banner: neither the method (Pearson instead of Spearman) nor the period is the same.

Finally, compare the report with the [Signals to watch](#signaux-a-surveiller) table, and discuss it with the team using the retro questions.

## Good to know {#bon-a-savoir}

- The chart shows finished issues: in the lists, each one has an end date. An issue without an estimate has no column to go in; check the share of estimated issues before drawing conclusions for the whole team.
- Cycle time runs from the entry into the first in-progress step to the end of the issue. The wait before starting, the reaction time, is not counted.
- This chart has no step filter, whereas the Flow Time Histogram lets you choose the first and last steps. Their number of issues and their 85th percentile may therefore differ.
- Durations are in working days, according to the calendar of the product: see [2.9 Product settings](./produit-reglages.md).
- The P85 written on the chart is rounded up to the next day; table mode gives the exact value. For 1 point, the “1 sprint = 10 d” label may hide it: read it in the table.
- The list titled “2 points selected” covers two story point values, not two issues: the number of issues is in brackets.
- An estimate changed afterwards distorts the reading: compare issues estimated before they started.
- The values proposed when the chart opens come from the default settings of the product: see [2.9 Product settings — Default Settings](./produit-reglages.md#reglages-par-defaut).

## See also {#voir-aussi}

[2.5 The charts](./produit-graphiques.md) · [2.5.3 Flow Time Histogram](./graphique-histogramme-temps-flux.md) · [2.5.5 Flow Time Evolution](./graphique-evolution-temps-flux.md) · [2.5.13 Velocity](./graphique-velocite.md) · [2.6 The issues list](./produit-liste-tickets.md) · [2.7 The forecast](./produit-prevision.md) · [2.9 Product settings — Default Settings](./produit-reglages.md#reglages-par-defaut)
