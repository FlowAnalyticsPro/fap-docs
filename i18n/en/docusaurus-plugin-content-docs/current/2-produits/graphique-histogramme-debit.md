---
id: graphique-histogramme-debit
slug: /graphique-histogramme-debit
title: "2.5.2 Throughput Histogram"
sidebar_label: "2.5.2 Throughput Histogram"
sidebar_position: 5.02
guide_version: "8.1"
---

## What this chart is for {#a-quoi-sert-ce-graphique}

The Throughput Histogram shows how throughput is distributed: in how many periods the team completed 0, 1, 2, 3… issues. Where the [Throughput Run](./graphique-suivi-debit.md) lays throughput out over time, the histogram groups it to show its shape. It answers two questions: what throughput is usual, and what throughput can we commit to without too much risk?

It is the chart to open before committing to a number of issues per period, and to judge how reliable a forecast is: the tighter the distribution, the more precise the forecast.

## Who it is for {#pour-qui}

- **Product Owner, delivery manager**: know what number of issues per period to commit to, with a confidence level rather than an average.
- **Scrum Master, agile coach**: read the shape of the distribution, spot periods at zero and batch deliveries, and discuss them in the retrospective.
- **Manager**: compare how regular delivery is before and after a change.

## How to get there {#comment-y-acceder}

Product header › Charts › Throughput Histogram.

## What you see {#ce-que-vous-voyez}

| Element | What it shows |
| --- | --- |
| The bars | One bar per throughput value: its height is the number of periods in which the team completed that number of issues. |
| The percentile lines | The throughput percentiles, with their value in issues: 85 % of the periods delivered at most the value of the 85 % line. |
| The legend | Each element of the chart, with its value in issues for the lines. |
| The distribution type | Below the chart, the shape of the throughput distribution, which tells whether its variability is under control. |
| The Filters panel | On the left: the period, the cycle, what counts as done, then the issue filters. |

## What you can do {#ce-que-vous-pouvez-faire}

The actions common to all charts (filter, show the table, ask Alice for an analysis) are described in [2.5 The charts](./produit-graphiques.md), and the list of issues, their detailed view and the export in [2.5.1 Throughput Run](./graphique-suivi-debit.md#ce-que-vous-pouvez-faire). Specific to this chart:

- **Choose the period** over which throughput is counted.
- **Choose the cycle**, that is the length of a period: the histogram counts the issues completed per day, per week, per month…
- **Choose what counts as done**: reaching a step or a status category, as in the Throughput Run.
- **Filter the issues**, then Apply. Reset filters goes back to the default values.
- **Read the detail of a bar**: hover over it to see its number of periods.
- **List the issues of a bar**: click it. The list of its issues opens on the right; clicking an issue opens its detailed view, whose Open the issue in Jira button opens it in Jira.
- **Understand the distribution type**: click the ⓘ next to it.
- **Export the chart**: the … button exports it as an image or as data, or prints it; the icon next to it shows it full screen.

## How to read it {#comment-le-lire}

Read the histogram in four steps:

1. **The peak**: the tallest bar gives the most frequent throughput. The 50 % line gives the median throughput: half of the periods delivered at least that much.
2. **The spread**: the closer the bars are together, the more predictable the pace. A wide gap between the 25 % and 85 % lines signals irregular delivery.
3. **The left side**: the bars at 0 or 1 issue are periods in which almost nothing was completed. Are they rare or frequent?
4. **The right side**: a few isolated bars far to the right are delivery peaks. Check their issues before taking them into account.

To commit, start from the low end of the distribution rather than from the peak: the value of the 25 % line was reached or exceeded in three periods out of four.

## Use cases {#cas-dusage}

| Situation | What the chart shows | What you conclude |
| --- | --- | --- |
| The Product Owner must announce how many issues the team can complete per 2-week sprint. | A peak at 8 issues, a 25 % line at 6 and an 85 % line at 11. | Commit to 6, aim for 8, and confirm a date with [the forecast](./produit-prevision.md). |
| The team says it is “regular”, but stakeholders see nothing arrive in some weeks. | A tall bar at 0 issues, next to a group of bars between 5 and 9. | Delivery happens in batches: look for what holds up the end of the work, for example a grouped acceptance test or release. |
| A forecast gives a very wide range of dates. | Bars spread from 0 to 15 issues, with no clear peak. | Throughput variability widens the forecast: reduce issue size and work in progress before looking for more precision. |
| The team changed its organization three months ago. | Over the last three months, the bars tighten around 5 to 7 issues; over the year, they spread from 0 to 12. | The change makes delivery more predictable: use the recent period to commit. |

## Signals to watch {#signaux-a-surveiller}

| Signal | What it may indicate |
| --- | --- |
| A tall bar at 0 issues | Batch delivery, interruptions (holidays, release freeze), or issues that do not reach the chosen step. |
| Very spread-out bars, with no clear peak | Issues of very different sizes, too much work in progress, priorities that change often. |
| Two separate peaks | Two ways of working mixed together: two types of work, two teams, or a change during the period. |
| A few isolated bars far to the right | An exceptional event: mass closure, backlog clean-up, catching up on old issues. |
| A peak that moves to the left from one period to the next | A lasting drop in capacity, more invisible work, or bigger issues. |
| A distribution suddenly much tighter or shifted to the right | Issues split more finely, or a workflow change: check the settings before concluding. |

## Alice’s analysis {#lanalyse-dalice}

On this chart, Alice produces a report on the throughput distribution: the typical throughput and its dispersion, the predictability and the capacity to commit to, the atypical periods, then the risks, recommendations ranked by priority and the limits of the analysis. The report can be downloaded as an HTML or PDF file.

**How to use it.** Start from the predictability verdict and the values suggested for a commitment, and compare them with the [Signals to watch](#signaux-a-surveiller) table. Open the bars flagged to see their issues, then decide with the team whether it is a one-off event or a lasting pattern.

## Good to know {#bon-a-savoir}

- The histogram loses the order of the periods: it tells how many times a throughput was reached, not when. To see a trend or date a peak, open the [Throughput Run](./graphique-suivi-debit.md).
- Throughput counts issues, not points or days: a big issue and a small one count the same.
- The last period is often incomplete, since it is still running: it can inflate the bars on the left.
- A longer period gives a more stable distribution, but mixes the team’s old and new ways of working. After a change, prefer a recent period.
- Alice analyzes at most the last 3 months: if the period of the chart is longer, a note says so at the top of the report.
- The values offered when the chart opens come from the default settings of the product: see [2.9 Product settings — Default Settings](./produit-reglages.md#reglages-par-defaut).

## See also {#voir-aussi}

[2.5 The charts](./produit-graphiques.md) · [2.5.1 Throughput Run](./graphique-suivi-debit.md) · [2.7 The forecast](./produit-prevision.md) · [2.9 Product settings — Default Settings](./produit-reglages.md#reglages-par-defaut)
