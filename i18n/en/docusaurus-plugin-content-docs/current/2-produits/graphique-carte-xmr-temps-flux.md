---
id: graphique-carte-xmr-temps-flux
slug: /graphique-carte-xmr-temps-flux
title: "2.5.6 Flow XmR Chart"
sidebar_label: "2.5.6 Flow XmR Chart"
sidebar_position: 5.06
guide_version: "8.1"
video: bEeYoUTNNuw
---

## What this chart is for {#a-quoi-sert-ce-graphique}

The Flow XmR Chart is a control chart: it shows the flow time of each finished issue, in order of completion, with limits computed on a reference, and flags unusual process behavior. It answers two questions: is the flow time stable, and therefore predictable, and which issues or series of issues fall outside the usual behavior?

It complements the other flow time charts: the [Flow Time Scatterplot](./graphique-nuage-points-temps-flux.md) shows each issue at its date; the [Flow Time Evolution](./graphique-evolution-temps-flux.md) sums up each month; the XmR chart lines up the issues in the order they were finished, measures the gap from one issue to the next and applies detection rules, to tell normal variation from real signals.

## Who it is for {#pour-qui}

- **Scrum Master, agile coach**: know whether a long flow time is normal variation or a signal, and act only on a real signal.
- **Product Owner, delivery manager**: check that the process is stable enough for its past lead times to be used for forecasting.
- **Manager**: see whether a change in organization or practice has moved the flow time.

## How to get there {#comment-y-acceder}

Product header › Charts › Flow XmR Chart.

## What you see {#ce-que-vous-voyez}

<figure>

![The Flow XmR Chart, with the detail of a point](/img/fiches/graphique-carte-xmr-temps-flux/en/figure-46.png)

<figcaption>Figure 46 – The Flow XmR Chart</figcaption>
</figure>

| Element | What it shows |
| --- | --- |
| The status | Next to the title, Signal detected as soon as a detection rule is triggered. Excluding blocked time is added when the blocked time is excluded. |
| The key figures | Below the title: the mean, the upper limit and the lower limit (XmR), the average moving range, the reference (the issues the limits are computed on) and the number of issues with a signal. |
| The message | A hint about the signals, for example how many points above the upper limit are issues blocked in the flow. |
| Flow time of the issues (X) | One point per finished issue: its rank in the order of completion on the horizontal axis, its flow time in days on the vertical axis. The vertical axis takes the name of the time measured. |
| The signals | A red triangle for an issue with a signal above the mean, a green triangle for an issue with a signal below the mean. An empty circle marks an issue excluded from the reference. |
| The lines | The mean, the upper limit (XmR), beyond which a flow time falls outside the usual behavior, and the 1 sigma and 2 sigma lines, used by the detection rules. The lower limit is drawn only if it is above zero. |
| The reference zone | The blue band: the issues the mean and the limits are computed on. |
| Moving ranges (mR) | For each issue, the gap in flow time with the previous issue, with the average moving range and its upper limit. A red point marks a gap beyond the limit: a sudden jump from one issue to the next. The arrow next to the title collapses this chart. |
| The navigation bars | Below each chart, to zoom on part of the issues. |
| Detection rules | Below the charts, the four rules, each with its state (Triggered) and its issues: one point beyond a limit; 2 out of 3 consecutive points beyond the same 2 sigma line; 4 out of 5 consecutive points beyond the same 1 sigma line; 8 consecutive points on the same side of the mean. |
| The Filters panel | On the left: Period, Begin Step, End Step, Blocked time, the issue filters, Reference and 1 and 2 sigma lines. The ‹ arrow collapses the panel. |

## What you can do {#ce-que-vous-pouvez-faire}

The actions common to all charts (filter, show the table, ask Alice for an analysis) are described in [2.5 The charts](./produit-graphiques.md). Period, Begin Step, End Step, Blocked time and the issue filters work as in the [Flow Time Histogram](./graphique-histogramme-temps-flux.md#ce-que-vous-pouvez-faire). The list of issues and the detailed view of an issue work as in the [Throughput Run](./graphique-suivi-debit.md#ce-que-vous-pouvez-faire). Specific to this chart:

- **Choose the reference**: in Reference, Automatic computes the limits on the first 20 issues finished in the period; Manual lets you choose the number of issues and the starting issue, or start again from the first issue. You can also drag the mouse across the chart to place the reference zone. The mean, the limits and the signals are recomputed.
- **Exclude an issue from the reference**: click its point. An atypical issue in the reference widens the limits and hides signals.
- **See what blockers cost**: with Blocked time set to Excluded, the chart shows Excluding blocked time and a message compares the upper limit in total time and excluding blocked time, as well as the number of points beyond it and of issues with a signal. A grey line recalls the upper limit in total time.
- **Show or hide the sigma lines**: with the 1 and 2 sigma lines switch.
- **Read the detail of a point**: hover over it. On the X chart, the tooltip gives the issue, its end date, its flow time, its time blocked in the flow, its moving range and the rules triggered; on the moving ranges chart, the gap and the issue it is compared with.
- **See the issues of a rule**: click the title of a rule to make its points stand out on the chart; a label at the top of the chart recalls it, and its cross returns to the full display. See the N issues opens their list, with an explanation of the rule.
- **List the issue of a point**: click it. The list opens on the right and tells whether the issue is in the reference zone or compared with the limits. It gives in particular its rank, its flow time, its end date, its time blocked in the flow and its time excluding blocked time; Columns adds others.
- **See the detail of an issue**: click an issue in the list. Its detailed view gives its times, its efficiency, its flagged time and its path step by step; the Open the issue in Jira button opens it in Jira.
- **Zoom on part of the issues**: drag the handles of the navigation bar; the − button returns to all the issues.
- **Export a chart**: the … button of each chart exports it as an image (PNG, JPG, SVG or PDF) or prints it (Print); the icon next to it shows it full screen.

<figure>

![The issues of a detection rule, with its points highlighted](/img/fiches/graphique-carte-xmr-temps-flux/en/figure-47.png)

<figcaption>Figure 47 – The issues of a detection rule</figcaption>
</figure>

<figure>

![The detailed view of an issue, with the tooltip of the Open the issue in Jira button](/img/fiches/graphique-carte-xmr-temps-flux/en/figure-48.png)

<figcaption>Figure 48 – The detailed view of an issue</figcaption>
</figure>

## How to read it {#comment-le-lire}

Read the chart in four steps:

1. **The reference**: check that it represents a normal way of working for the team. If it contains atypical issues or issues already flagged, the limits are skewed: exclude these issues or place the reference on a more homogeneous period.
2. **The points between the limits**: this is the normal variation of the process. As long as an issue stays below the upper limit, looking for the cause of its duration rarely leads far: only a change in the process will shorten lead times.
3. **The signals**: a point beyond the upper limit is an issue outside the usual behavior; a series of points on the same side of the mean, or close to the sigma lines, shows that the flow time has shifted. These are the cases to understand.
4. **The moving ranges**: peaks beyond their limit flag sudden jumps from one issue to the next, for example very short and very long issues alternating.

A process without a signal is predictable: its past lead times can then be used to forecast future ones.

## Use cases {#cas-dusage}

| Situation | What the chart shows | What you conclude |
| --- | --- | --- |
| An issue took much longer than usual. | Its point stays below the upper limit. | Normal variation: no need to look for its cause; to go faster, the process must change. |
| A few issues clearly exceed the upper limit. | Isolated red triangles, and peaks on the moving ranges chart. | Special causes: open these issues and look for what held them back (blocker, dependency, oversight). |
| The issues beyond the limit are almost all blocked. | With Blocked time set to Excluded, most of them go back below the upper limit. | Blockers make the lead times: dealing with them will shorten lead times more than speeding up the work itself. |
| The team changed its way of working. | Since then, rule 4 is triggered: a long series of points below the mean. | The flow time has dropped for good: place the reference after the change to recompute the limits. |

## Signals to watch {#signaux-a-surveiller}

| Signal | What it may indicate |
| --- | --- |
| A point beyond the upper limit (rule 1) | A special cause: long blocker, external dependency, issue forgotten or closed after the fact. |
| Points grouped beyond the 2 sigma or 1 sigma lines (rules 2 and 3) | A period when the flow gets clogged: too much work started at the same time. |
| 8 consecutive points on the same side of the mean (rule 4) | A lasting shift of the flow time, up or down. |
| Peaks on the moving ranges chart | Sudden jumps from one issue to the next: issues of very different sizes. |
| Many issues with a signal in the reference | A reference that is not representative: limits too wide, which hide signals. |
| Many points at 0 days | Issues closed without going through the flow. |

## Alice’s analysis {#lanalyse-dalice}

On this chart, Alice produces a report in several parts, which recalls at the top the period, the measured flow, the reference, the issue types included and the filters of the chart:

- **Synthesis**: the status, the mean, the upper and lower limits, the number of issues with a signal and the reference, with a verdict on the stability of the flow.
- **Signals**: each detection rule, triggered or not, with its issues.
- **Level shift**: the series of consecutive issues above or below the mean, and the issue they start from.
- **Variability**: the average moving range, the upper limit of the moving ranges and the moving ranges above their limit, with their interpretation.
- **Reference quality**: the reference, the number of excluded issues and of issues with a signal in the reference, whether the limits are provisional, a piece of advice and the issues to review.
- **Risks**, with their likelihood and impact, **Recommendations** ranked by priority, with their expected impact, **Questions for the retrospective** and **Missing data**.

The report can be downloaded as HTML or PDF.

<figure>

![Alice’s analysis of the Flow XmR Chart, with the synthesis and the signals](/img/fiches/graphique-carte-xmr-temps-flux/en/figure-49.png)

<figcaption>Figure 49 – Alice’s analysis of the Flow XmR Chart</figcaption>
</figure>

**Example.** Over the whole period, Alice detects a signal: a mean of 20.6 days, an upper limit of 90.9 days and 50 issues with a signal out of 187, with the four rules triggered; she concludes that the delivery flow shows signs of instability and a lack of predictability. She describes three level shifts, a series of 15 issues below the mean then two series above it, and 15 moving ranges above their limit of 86.3 days, reflecting abrupt swings between very long and short issues. She advises excluding issues from the reference: 16 of its 20 issues are flagged by the rules, and an issue at more than 200 days inflates the mean and the moving ranges. She sees two risks: unreliable delivery SLEs and an accumulation of aging work. She recommends cleaning up the reference by reviewing this outlier, introducing active work-in-progress management and item aging policies, and investigating the root causes of the extreme jumps in lead time.

**How to use it.** Start with the reference quality: if Alice advises excluding issues or moving the reference, do it, then run the analysis again. Then compare the signals and the level shifts with the [Signals to watch](#signaux-a-surveiller) table, open the issues mentioned and decide with the team whether they are special causes or a shift of the process. The questions for the retrospective are a good starting point for that discussion.

## Good to know {#bon-a-savoir}

- The limits depend on the reference: change it, and the limits, the signals and the number of issues with a signal change too.
- The horizontal axis is the rank of the issue in the order of completion, not a date: to place the issues in time, open the [Flow Time Scatterplot](./graphique-nuage-points-temps-flux.md).
- Only finished issues are counted. An issue in progress for a long time does not appear yet: follow it with the [Aging](./graphique-vieillissement.md) chart.
- With Blocked time set to Excluded, the flow time excluding blocked time is a projection: it feeds neither the SLE (service level expectation), nor the forecast, nor the dashboard cards.
- Flow times are counted in working days, according to the product calendar: see [2.9 Product settings](./produit-reglages.md).
- The values proposed when the chart opens (period, steps, filters) come from the default settings of the product: see [2.9 Product settings — Default Settings](./produit-reglages.md#reglages-par-defaut).
- In Table mode, each row is an issue: its rank, its key, its type, its end date, its flow time, its moving range, whether it belongs to the reference, the rules it triggers and its time blocked in the flow. The Chart button returns to the chart.

## See also {#voir-aussi}

[2.5 The charts](./produit-graphiques.md) · [2.5.4 Flow Time Scatterplot](./graphique-nuage-points-temps-flux.md) · [2.5.5 Flow Time Evolution](./graphique-evolution-temps-flux.md) · [2.5.7 Flow Time Trend](./graphique-tendance-temps-flux.md) · [2.6 The issues list](./produit-liste-tickets.md) · [2.9 Product settings — Default Settings](./produit-reglages.md#reglages-par-defaut)
