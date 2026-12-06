---
id: graphique-suivi-debit
slug: /graphique-suivi-debit
title: "2.5.1 Throughput Run"
sidebar_label: "2.5.1 Throughput Run"
sidebar_position: 5.01
guide_version: "8.1"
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

![The Throughput Run, with the issues of a period](/img/fiches/produit-graphiques/en/figure-15.png)

<figcaption>Figure 15 – The Throughput Run, with the issues of a period</figcaption>
</figure>

| Element | What it shows |
| --- | --- |
| The bars | The number of issues completed in each period. Each bar is split according to Group by, for example by issue type. |
| The Average line | The average throughput per period, since the first period displayed. It settles as periods are added. |
| The 25 %, 50 %, 75 %, 85 % and 98 % lines | The throughput percentiles, with their value in issues. For example, “85 % (16 issues)”: 85 % of the periods delivered 16 issues or fewer. |
| The LCL and UCL lines | The lower and upper control limits. |
| The LNPL and UNPL lines | The lower and upper natural process limits. |
| The legend | Each element of the chart, with its value in issues for the lines. |
| The navigation bar | Above the chart, an overview of the whole period. |
| The distribution type | Below the chart, for example “Thin-Tailed Distribution”. |

## What you can do {#ce-que-vous-pouvez-faire}

The filters, the list of the issues of a bar, the table and the Alice analysis are common to all charts: see [2.5 The charts](./produit-graphiques.md). Specific to this chart:

- **Choose the cycle**: the length of each period, for example weekly, every 2 weeks or monthly.
- **Choose the end status**: with Throughput by and Status, set the status from which an issue counts as completed, for example Done.
- **Split the bars**: with Group by, for example by issue type.

## How to read it {#comment-le-lire}

Read the chart from left to right, in four steps:

1. **The level**: the Average line and the 50 % line give the usual throughput of the team.
2. **The regularity**: do most bars stay between the 25 % and 85 % lines? The narrower the gap between these two lines, the more predictable the pace.
3. **The exceptions**: a bar beyond the limits (UCL, UNPL) or at zero is not an ordinary variation. Look for its cause before drawing a trend from it.
4. **The composition**: with Group by, look at what fills the bars, for example the share of bugs.

Compare comparable periods: the last period is often incomplete, since it is still running.

## Use cases {#cas-dusage}

| Situation | What the chart shows | What you conclude |
| --- | --- | --- |
| The Product Owner prepares a release and must announce what will fit in the next 3 months. | A throughput every 2 weeks mostly between 8 and 16 issues, with a median of 12. | Commit to the low end of the range, and confirm the date with [the forecast](./produit-prevision.md) rather than with the average. |
| The team limited its work in progress two months ago. | The bars of the last months are more regular, and the average goes up. | The change pays off: keep it, and review it in the retrospective in a few periods. |
| The throughput of one period clearly exceeds the others. | A bar at the 98 % line, filled mostly with tasks. | Open the bar to see its issues: a mass closure or a backlog clean-up does not reflect the real pace. |
| Stakeholders feel that “the team delivers less”. | A stable throughput, but a growing share of bugs. | The topic is not speed but quality: discuss it with the Defect card of the dashboard. |

## Signals to watch {#signaux-a-surveiller}

| Signal | What it may indicate |
| --- | --- |
| Very irregular bars, a wide gap between 25 % and 85 % | Work delivered in batches (end of sprint, grouped release), issues of very different sizes, too much work in progress. |
| A bar beyond UCL or UNPL | An exceptional event: mass closure, backlog clean-up, late splitting of issues. |
| One or more periods at zero | An interruption (holidays, release freeze), a blockage, or issues that do not reach the chosen end status. |
| An average that drops period after period | A lasting drop in capacity, more invisible work (support, incidents), or bigger issues. |
| A growing share of bugs | Quality debt taking the place of planned work. |
| A sudden rise in throughput with no change in the team | Issues split more finely, or a workflow change: check the settings before concluding. |

## Alice’s analysis {#lanalyse-dalice}

{/* To be completed from the captures: what Alice analyzes for this chart, a real anonymized example, how to use it with the signals. */}

## Good to know {#bon-a-savoir}

- Throughput counts issues, not points or days: a big issue and a small one count the same. Issues of comparable size make throughput more meaningful.
- An issue counts in the period in which it reaches the chosen end status.
- The values offered when the chart opens (period, cycle, statuses, filters) come from the default settings of the product: see [2.9 Product settings — Default Settings](./produit-reglages.md#reglages-par-defaut).
- The Throughput card of the dashboard and this chart do not measure exactly the same thing: the card covers the computation period of the product, the chart its own period and end status. Do not try to make them match.

## See also {#voir-aussi}

[2.5 The charts](./produit-graphiques.md) · [2.4 The dashboards](./produit-tableaux-de-bord.md) — Throughput card · [2.7 The forecast](./produit-prevision.md) · [2.9 Product settings — Default Settings](./produit-reglages.md#reglages-par-defaut)
