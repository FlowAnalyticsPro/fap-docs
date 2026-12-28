---
id: graphique-poids-tickets-temps-cycle
slug: /graphique-poids-tickets-temps-cycle
title: "2.5.17 Story Point vs Cycle Time"
sidebar_label: "2.5.17 Story Point vs Cycle Time"
sidebar_position: 5.17
guide_version: "8.1"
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

TO COMPLETE FROM THE ENGLISH CAPTURE: figures 100 and 101, labels of the banner, the axes, the lines, the scale, the table and the Filters panel.

## What you can do {#ce-que-vous-pouvez-faire}

TO COMPLETE FROM THE ENGLISH CAPTURE: labels and figures 102 to 104.

## How to read it {#comment-le-lire}

Read the chart in four steps:

1. **The volumes**: first look at the “n” of each column. A value with two or three issues proves nothing, one way or the other.
2. **The medians**: follow the dark lines from left to right. If they rise at each value, bigger issues generally take longer. If they rise and then fall, the order of the estimates is not the order of the durations.
3. **The overlap**: compare the heights covered by two neighboring columns. The more they overlap, the less the estimate of an issue tells you about its duration, even if the medians rise.
4. **The 85 % time**: compare the orange lines with each other, then with the SLE line. If they do not follow the order of the estimates, one rule for all issues, the SLE, is safer than one rule per value.

TO COMPLETE FROM THE ENGLISH CAPTURE: reading of figures 100 and 101.

**What to do when the answer is no?**

- **Announce an observed time**: the SLE, whatever the estimate. Follow it with the [Flow Time Histogram](./graphique-histogramme-temps-flux.md) and the [Flow Time Evolution](./graphique-evolution-temps-flux.md).
- **Forecast in number of issues**: for a batch or a date, use [the forecast](./produit-prevision.md), which starts from the real pace of the team.
- **Split**: if only the smallest issues are predictable, split the others rather than refining their estimate.
- **Look for where the time goes**: open the long issues of each column. A waiting step often weighs more than the size of the work.

Be careful the other way round too. If durations rise with points, that does not prove that the estimate causes the duration: big issues may also depend on other teams, or wait longer for a validation. And this result holds for one team and one period: the story points of one team cannot be compared with those of another.

## Use cases {#cas-dusage}

TO COMPLETE FROM THE ENGLISH CAPTURE.

## Signals to watch {#signaux-a-surveiller}

| Signal | What it may indicate |
| --- | --- |
| Columns that overlap widely | The estimate does not predict the duration: waiting weighs more than size. |
| Medians that rise and then fall | Values that are not clearly told apart, or issues of a different nature in the same column. |
| Medians that rise steadily, with little overlap | A usable order of magnitude, to be checked from time to time. |
| A very spread-out column | Very different issues under the same estimate: open them and compare their steps. |
| Many dots above the 1 sprint line | Issues that are too big, or that wait: one sprint is not enough to finish them. |
| Many orange dots at the top of a column | Blockers that lengthen these issues: compare with the blocked time excluded. |
| A column marked as low volume | Too few issues to conclude: widen the period or ignore the column. |

## Alice’s analysis {#lanalyse-dalice}

TO COMPLETE FROM THE ENGLISH CAPTURE: sections of the report, figure 105 and example.

## Good to know {#bon-a-savoir}

- The chart shows finished issues: in the lists, each one has an end date. An issue without an estimate has no column to go in; check the share of estimated issues before drawing conclusions for the whole team.
- Cycle time runs from the entry into the first in-progress step to the end of the issue. The wait before starting, the reaction time, is not counted.
- This chart has no step filter, whereas the Flow Time Histogram lets you choose the first and last steps. Their number of issues and their 85th percentile may therefore differ.
- Durations are in working days, according to the calendar of the product: see [2.9 Product settings](./produit-reglages.md).
- An estimate changed afterwards distorts the reading: compare issues estimated before they started.
- The values proposed when the chart opens come from the default settings of the product: see [2.9 Product settings — Default Settings](./produit-reglages.md#reglages-par-defaut).

## See also {#voir-aussi}

[2.5 The charts](./produit-graphiques.md) · [2.5.3 Flow Time Histogram](./graphique-histogramme-temps-flux.md) · [2.5.5 Flow Time Evolution](./graphique-evolution-temps-flux.md) · [2.5.13 Velocity](./graphique-velocite.md) · [2.6 The issues list](./produit-liste-tickets.md) · [2.7 The forecast](./produit-prevision.md) · [2.9 Product settings — Default Settings](./produit-reglages.md#reglages-par-defaut)
