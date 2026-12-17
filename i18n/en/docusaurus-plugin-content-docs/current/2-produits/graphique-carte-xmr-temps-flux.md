---
id: graphique-carte-xmr-temps-flux
slug: /graphique-carte-xmr-temps-flux
title: "2.5.6 Flow XmR Chart"
sidebar_label: "2.5.6 Flow XmR Chart"
sidebar_position: 5.06
guide_version: "8.1"
---

## What this chart is for {#a-quoi-sert-ce-graphique}

The Flow XmR Chart is a control chart: it follows the flow time of the completed issues, one issue after the other, and compares it with the natural process limits. It answers two questions: is the flow time stable, and therefore predictable, and which issues or periods fall outside the usual behavior?

It complements the other flow time charts: the [Flow Time Scatterplot](./graphique-nuage-points-temps-flux.md) shows each issue at its date; the [Flow Time Evolution](./graphique-evolution-temps-flux.md) sums up each month; the XmR Chart puts the issues in the order they were completed and adds the gap from one issue to the next, to tell normal variation from real signals.

## Who it is for {#pour-qui}

- **Scrum Master, agile coach**: know whether a long flow time is an accident or a signal, and start an improvement action only on a real signal.
- **Product Owner, delivery manager**: check that the process is stable enough for its past lead times to be used for forecasting.
- **Manager**: see whether a change in organization or practice has shifted the flow time.

## How to get there {#comment-y-acceder}

Product header › Charts › Flow XmR Chart.

## What you see {#ce-que-vous-voyez}

| Element | What it shows |
| --- | --- |
| The individual values chart (X) | One point per completed issue, in the order it was completed, with its flow time in days. |
| The center line | The average flow time over the period. |
| The LNPL and UNPL lines | The lower and upper natural process limits: the range in which the flow time normally varies. See the [Flow Time Scatterplot](./graphique-nuage-points-temps-flux.md#ce-que-vous-voyez). |
| The moving range chart (mR) | For each issue, the gap in flow time with the previous issue: it shows whether the variation from one issue to the next stays usual. |
| The moving range average and limit | The average gap from one issue to the next, and the limit beyond which a gap is unusual. |
| The legend | Each line of the chart, with its value in days. |
| Multiple selection | Above the chart, the switch that lets you list the issues of several points at once. |
| The Filters panel | On the left: Period, Begin Step, End Step, Blocked time, then the issue filters. The ‹ arrow collapses the panel. |

## What you can do {#ce-que-vous-pouvez-faire}

The actions common to all charts (filter, show the table, ask Alice for an analysis) are described in [2.5 The charts](./produit-graphiques.md). Period, Begin Step, End Step, Blocked time and the issue filters work as in the [Flow Time Histogram](./graphique-histogramme-temps-flux.md#ce-que-vous-pouvez-faire). The list of issues and the detailed view of an issue work as in the [Throughput Run](./graphique-suivi-debit.md#ce-que-vous-pouvez-faire). Specific to this chart:

- **Choose the time measured**: with Begin Step and End Step, switch for example from the cycle time to the lead time. The points, the center line and the limits are recomputed.
- **Read the detail of a point**: hover over it to see its issue and its flow time.
- **List the issues of a point**: click it. The list opens on the right; Columns adds other columns.
- **See the detail of an issue**: click an issue in the list. Its detailed view gives its times, its efficiency, its flagged time and its path step by step; the Open the issue in Jira button opens it in Jira.
- **List the issues of several points**: turn on Multiple selection, then Shift + click other points.
- **Export the chart**: the … button exports it as an image or as data, or prints it; the icon next to it shows it full screen.

## How to read it {#comment-le-lire}

Read the chart in three steps:

1. **The points between the limits**: this is the normal variation of the process. As long as the points stay between LNPL and UNPL, looking for the cause of an issue longer than the others leads nowhere: only a change in the process will shorten lead times.
2. **The signals**: a point beyond UNPL is an issue outside the usual behavior; a long run of points on the same side of the center line shows that the flow time has shifted. These are the cases to understand.
3. **The moving ranges**: a peak beyond their limit marks a sudden jump from one issue to the next; a calm moving range chart confirms that the variation stays usual.

A stable process is predictable: its past lead times can then be used to announce future ones.

## Use cases {#cas-dusage}

| Situation | What the chart shows | What you conclude |
| --- | --- | --- |
| An issue took much longer than usual. | Its point stays below UNPL. | Normal variation: no need to look for its cause; to go faster, the process must change. |
| A few issues are well above UNPL. | Isolated points beyond the limit, and peaks on the moving range chart. | Special causes: open these issues and look for what held them up (blocker, dependency, forgotten issue). |
| The team changed its way of working. | Since then, a long run of points below the center line. | The flow time has gone down for good: narrow the period to after the change to recompute the limits. |
| You want to know whether past lead times can be used to forecast. | Few points outside the limits and no long run on one side. | The process is stable: its lead times are a reliable basis for forecasts. |

## Signals to watch {#signaux-a-surveiller}

| Signal | What it may indicate |
| --- | --- |
| A point beyond UNPL | A special cause: long blocker, external dependency, issue forgotten or closed after the fact. |
| A long run of points on the same side of the center line | A lasting shift of the flow time, up or down. |
| A peak on the moving range chart | A sudden jump from one issue to the next. |
| Very wide limits | A very variable process: lead times hard to announce. |
| Many points at 0 days | Issues closed without going through the flow. |

## Alice’s analysis {#lanalyse-dalice}

On this chart, Alice produces a report in several parts, taken from the capture.

The report can be downloaded as HTML or PDF.

**How to use it.** Start from the synthesis, then compare the signals it points out with the [Signals to watch](#signaux-a-surveiller) table. Open the issues mentioned and decide with the team whether they are special causes or a shift of the process.

## Good to know {#bon-a-savoir}

- Only completed issues are counted. An issue in progress for a long time does not appear yet: follow it with the Aging chart.
- Flow times are counted in working days, according to the product calendar: see [2.9 Product settings](./produit-reglages.md).
- Alice analyzes at most the last 3 months: if the period of the chart is longer, a note says so at the top of the report. Her figures, her limits for example, may therefore differ from those of the chart.
- The values proposed when the chart opens (period, steps, filters) come from the default settings of the product: see [2.9 Product settings — Default Settings](./produit-reglages.md#reglages-par-defaut).

## See also {#voir-aussi}

[2.5 The charts](./produit-graphiques.md) · [2.5.4 Flow Time Scatterplot](./graphique-nuage-points-temps-flux.md) · [2.5.5 Flow Time Evolution](./graphique-evolution-temps-flux.md) · [2.6 The issues list](./produit-liste-tickets.md) · [2.9 Product settings — Default Settings](./produit-reglages.md#reglages-par-defaut)
