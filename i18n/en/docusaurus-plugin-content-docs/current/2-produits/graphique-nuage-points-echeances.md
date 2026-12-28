---
id: graphique-nuage-points-echeances
slug: /graphique-nuage-points-echeances
title: "2.5.15 Due Date Scatterplot"
sidebar_label: "2.5.15 Due Date Scatterplot"
sidebar_position: 5.15
guide_version: "8.1"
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

TO COMPLETE FROM THE ENGLISH CAPTURE: figure 90, labels of the axes, of the legend and of the Filters panel.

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
| The Filters panel | On the left: the period and the blocked issues, then the issue filters. The ‹ arrow collapses the panel. |

## What you can do {#ce-que-vous-pouvez-faire}

The actions common to all charts (filter, show the table, ask Alice for an analysis) are described in [2.5 The charts](./produit-graphiques.md). The list of issues and the detailed view of an issue work as in the [Throughput Run](./graphique-suivi-debit.md#ce-que-vous-pouvez-faire). Specific to this chart:

TO COMPLETE FROM THE ENGLISH CAPTURE: actions, with figures 91 to 93.

## How to read it {#comment-le-lire}

Read the chart in four steps:

1. **The zero line**: everything above it is late. Then look for the first percentile line that sits above it: it says what share of the commitments is met, and by how much the others overrun.
2. **The dots at the top**: these are the longest delays. Beyond the UNPL line, the delay is out of the ordinary: open these issues one by one.
3. **The dots at the bottom**: finishing very early is not always good news. The due date may have been set too far away.
4. **The spread of the dates**: scattered dots show due dates set issue by issue; a few crowded columns show milestone dates.

TO COMPLETE FROM THE ENGLISH CAPTURE: example read on figure 90.

The chart says by how much the due date is missed, not why. Open the detailed view of the issues to see where they waited.

## Use cases {#cas-dusage}

| Situation | What the chart shows | What you conclude |
| --- | --- | --- |
| You have to announce a date to a customer. | The 85 % line is at 3 days. | In 85 % of cases, the issue finishes no later than 3 working days after the date: announce this margin, or bring the internal due date forward. |
| Management thinks the team is always late. | The 75 % line is at zero, and the delays come from a few high dots. | Most dates are met: deal with the exceptions rather than change the whole organization. |
| Several issues are delivered late on the same day. | A single dot above zero groups many issues. | A common cause: a postponed release or a pending validation. List these issues to find it. |
| You want to know whether blockers make the team miss its due dates. | With only the blocked issues shown, the dots move clearly up. | Blockers cost commitments: remove them earlier, or allow for them in the dates. |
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

TO COMPLETE FROM THE ENGLISH CAPTURE: sections of the report, figure 94, example and how to use it.

## Good to know {#bon-a-savoir}

- Only the issues that have a due date in Jira appear.
- The gap is counted in working days: 59 days late on September 30 lead to December 23, that is 84 calendar days.
- The chart follows the due date, not the end date: an issue finished in December appears in June if it was promised for June.
- The colors follow different thresholds on the chart and in the list: a 7-day delay is orange on one, red in the other. Rely on the gap in days.
- The UNPL limit depends on the period. Alice’s analysis is limited to 3 months: the same issue can be beyond the limit in one and not in the other.
- The values proposed when the chart opens come from the default settings of the product: see [2.9 Product settings — Default Settings](./produit-reglages.md#reglages-par-defaut).

## See also {#voir-aussi}

[2.5 The charts](./produit-graphiques.md) · [2.5.4 Flow Time Scatterplot](./graphique-nuage-points-temps-flux.md) · [2.5.10 Aging](./graphique-vieillissement.md) · [2.5.8 Flow Time Breakdown](./graphique-flux-par-etape.md) · [2.5.1 Throughput Run](./graphique-suivi-debit.md) · [2.6 The issues list](./produit-liste-tickets.md) · [2.9 Product settings — Default Settings](./produit-reglages.md#reglages-par-defaut)
