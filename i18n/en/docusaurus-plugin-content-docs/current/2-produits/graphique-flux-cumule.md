---
id: graphique-flux-cumule
slug: /graphique-flux-cumule
title: "2.5.14 Cumulative Flow"
sidebar_label: "2.5.14 Cumulative Flow"
sidebar_position: 5.14
guide_version: "8.1"
video: ztjepNk099I
---

## What this chart is for {#a-quoi-sert-ce-graphique}

The Cumulative Flow chart shows how many issues are in each step of the workflow, over time. It answers two questions: does the work move steadily from one step to the next, and where does it build up?

It lets you see an imbalance take shape: a step that receives more work than it lets out grows wider week after week, well before lead times get longer.

The other charts look at the flow in a different way. The [Aging](./graphique-vieillissement.md) chart gives the age of each issue in progress, on a chosen date: it is the one that says which issues to deal with first. The [Flow Time Breakdown](./graphique-flux-par-etape.md) measures the time finished issues spent in each step. The [Throughput Run](./graphique-suivi-debit.md) counts the issues finished per period, without showing the work still in progress.

## Who it is for {#pour-qui}

- **Team, Scrum Master, agile coach**: spot the step where work builds up, and discuss it before lead times suffer.
- **Product Owner, delivery manager**: check that the team finishes as much work as it starts.
- **Manager**: see over several weeks the effect of an organizational change or of a limit on the work in progress.

## How to get there {#comment-y-acceder}

Product header › Charts › Cumulative Flow.

## What you see {#ce-que-vous-voyez}

<figure>

![The Cumulative Flow chart in the daily cycle, with the number of issues in each step on October 19](/img/fiches/graphique-flux-cumule/en/figure-85.png)

<figcaption>Figure 85 – The Cumulative Flow chart</figcaption>
</figure>

| Element | What it shows |
| --- | --- |
| The color bands | One band per step, stacked in the order of the workflow: the first step at the top, the finished steps at the bottom. The thickness of a band is the number of issues in the step on that date. |
| The top of the bands | All the issues that entered the workflow up to that date, finished ones included. |
| The red IN line | The trend of the arrivals: a straight line from the total of the first day to that of the last day. |
| The black OUT line | The trend of the deliveries, drawn in the same way from the finished issues. |
| Average IN and Average OUT | Under the title, the average number of issues that come in and go out in each cycle: per day, per month… |
| The axes | The dates (horizontal axis) and the number of issues (vertical axis). |
| The legend | The two lines, with their average, then the steps, in the order of the bands. |
| The navigation bar | Above the chart, an overview of the whole period. |
| Multiple selection | Above the chart, the switch that lets you list the issues of several dates at once. |
| The Filters panel | On the left: Period, Cycle and Step(s), then the issue filters. The ‹ arrow collapses the panel. |

## What you can do {#ce-que-vous-pouvez-faire}

The actions common to all charts (filter, show the table, ask Alice for an analysis) are described in [2.5 The charts](./produit-graphiques.md). The list of issues and the detailed view of an issue work as in the [Throughput Run](./graphique-suivi-debit.md#ce-que-vous-pouvez-faire). Specific to this chart:

- **Choose the period**: a preset period, from 1 week ago to 6 months ago, All, or Custom… to choose the dates.
- **Choose the cycle**: Daily, Weekly, Every 2 weeks, Every 3 weeks, Monthly or Yearly. Daily shows each movement; Monthly smooths the bands and brings out the trend. Average IN and Average OUT follow the chosen cycle.
- **Choose the steps**: in Step(s), remove a step or add one; All and None select or clear the list.
- **Read the details of a date**: hover over it to see the number of issues in each step and the value of the IN and OUT lines.
- **Zoom in on part of the period**: drag the handles of the navigation bar, or the mouse over the chart; the − button goes back to the whole period.
- **List the issues of a date**: click the chart at that date. The list opens on the right: it gives the issues that arrived in a step on that day, grouped by step, and not all those that are in it. It is empty if nothing moved.
- **List the issues of several dates**: turn on Multiple selection, or use Shift + click. The list shows the number of dates selected and groups the issues by date and by step.
- **Export the chart**: the … button exports it as an image (PNG, JPG, SVG or PDF) or as data (JSON, CSV, XLSX, HTML or PDF), or prints it (Print); the icon next to it shows it in full screen.

The settings of the Filters panel apply with the Apply button; Reset Filters goes back to the default values.

<figure>

![The Cumulative Flow chart in the monthly cycle, with an average of 28 issues in and 26.8 issues out per month](/img/fiches/graphique-flux-cumule/en/figure-86.png)

<figcaption>Figure 86 – The same chart, in the monthly cycle</figcaption>
</figure>

<figure>

![The issues of two selected dates, September 30 and October 18, grouped by date and by step, with the details of September 30](/img/fiches/graphique-flux-cumule/en/figure-87.png)

<figcaption>Figure 87 – The issues of two selected dates</figcaption>
</figure>

<figure>

![The detailed view of an issue, with its path step by step and the tooltip of the Open the issue in Jira button](/img/fiches/graphique-flux-cumule/en/figure-88.png)

<figcaption>Figure 88 – The detailed view of an issue</figcaption>
</figure>

## How to read it {#comment-le-lire}

Read the chart in four steps:

1. **The IN and OUT lines**: when they are parallel, the team finishes as many issues as it receives. If they move apart, work builds up; if they move closer, it goes down.
2. **The thickness of the bands**: look for the one that grows wider. Issues enter it faster than they leave: this is where the bottleneck forms.
3. **The band below**: this is the next step. If it gets thinner while the one above grows wider, it is short of work while the previous step has too much.
4. **The plateaus and the jumps**: a long flat line shows that nothing moves, a high jump that many issues moved on the same day.

Look at the thickness of a band, not at how high it sits: the bands are stacked, and one can rise only because those below it grow wider.

The two lines also give orders of magnitude:

- **the vertical gap** is the number of issues that came in and are not finished yet;
- **the horizontal gap** is the average time an issue takes to go through the workflow, in calendar days;
- **the slope** is the pace: that of the arrivals for IN, that of the deliveries for OUT.

Take figure 85. On October 19, 167 issues have entered the workflow and 135 are finished: 32 are left, including 8 in the first step and 7 in staging installation. On the same day, the IN and OUT lines are at 165.4 and 131.9, a gap of 33.5 issues. At a pace of 0.9 issue per day, an issue therefore takes about 37 days, weekends included, to go through the workflow.

Then look at the validation band, a few weeks earlier. It grows wider during September and holds 21 issues on September 29. The next day, it holds only 3: 18 issues became done at once, as the list of figure 87 shows. There was no lack of work: it waited, then went out in one batch.

Figure 86 shows what the daily cycle hides. In the daily cycle, IN and OUT both show 0.9 issue per day. In the monthly cycle, the gap appears: 28 issues come in each month and 26.8 go out. It is small, but it adds up month after month.

The chart says where work builds up, not why, nor how long each issue has been waiting. Then open the [Aging](./graphique-vieillissement.md) chart to find out which ones to deal with first.

## Use cases {#cas-dusage}

| Situation | What the chart shows | What you conclude |
| --- | --- | --- |
| The team feels overloaded although its throughput is not falling. | The IN and OUT lines move apart week after week. | More work comes in than goes out: finish before starting, and limit the work in progress. |
| Issues wait a long time for a review or a test. | The band of that step grows wider, the one below gets thinner. | The bottleneck is there: focus the team’s help on it rather than sending it more work. |
| The team limited its work in progress two months ago. | The bands of the steps in progress get thinner, then stay stable. | The limit holds: confirm the effect on lead times with the [Flow Time Trend](./graphique-tendance-temps-flux.md). |
| Deliveries always come at the end of the month. | Long plateaus, then a high jump on the finished steps. | Work waits to be delivered in batches: deliver more often, in smaller quantities. |
| You are preparing the retrospective. | A band starts to grow wider on a specific date. | Click that date to see the issues that arrived, then look for what changed: an absence, a new priority, an external dependency. |

## Signals to watch {#signaux-a-surveiller}

| Signal | What it may indicate |
| --- | --- |
| A band that grows wider and does not come back | A bottleneck: a step that cannot keep up with the previous ones. |
| The IN and OUT lines moving apart | More work started than finished: flow times are about to get longer. |
| A first band that gets thicker | Requests that arrive faster than the team can start them. |
| A band that is almost absent | A step that issues skip, or that is short of work. |
| Flat bands for several working days | A general blocker, absences or statuses not updated in Jira. |
| High jumps, far apart | Work that moves in batches: end of sprint, grouped release. |
| A sudden, isolated jump | A bulk update or a workflow change: check before you conclude. |

## Alice’s analysis {#lanalyse-dalice}

On this chart, Alice assesses the health of the flow as a whole: the balance between arrivals and deliveries, the bottleneck and how regular the deliveries are. The top of the report recalls the period, the cycle, the done steps, the issue types and the filters. If the period of the chart is longer, a note says that the analysis is limited to the last 3 months. The report includes:

- **Synthesis**: the pace of delivery, the balance between IN and OUT, the average work in progress and the main point to remember.
- **Flow health — Little’s Law**: a verdict, the throughput, the average work in progress and the resulting estimated cycle time: the work in progress divided by the throughput.
- **The bottleneck**: the step where work built up the most, with its average work in progress, its peak and its trend.
- **Delivery patterns**: a steady or a batch flow, the notable deliveries and the periods without delivery.
- **Band trends**: for each step, active or waiting, the work in progress at the start and at the end of the period, and its change.
- **End-of-period alert**: the work in progress on the last day, the share held by the most loaded step and the number of days since the last delivery.
- **Identified risks**, with their likelihood and impact, **Recommendations**, sorted by priority, **Retro questions** and **Analysis limits**.

The report can be downloaded as HTML or PDF.

<figure>

![Alice’s analysis of the Cumulative Flow chart, with the synthesis and the verdict on the health of the flow](/img/fiches/graphique-flux-cumule/en/figure-89.png)

<figcaption>Figure 89 – Alice’s analysis of the Cumulative Flow chart</figcaption>
</figure>

**Example.** Over the last 3 months of the chart in figure 85, Alice finds the health of the flow concerning, although arrivals and deliveries balance out: 0.91 issue per day versus 0.93. The average work in progress is 19.7 issues, hence an estimated cycle time of 21.1 days. She names validation as the bottleneck, with a peak of 21 issues at the end of September, then notes that work now builds up in two waiting steps: one goes from 1.4 to 5.4 issues, the other from 4.6 to 6.4. She recommends limiting the work in progress in the testing and staging steps and asks, for the retrospective, what prevents the team from releasing the features as soon as they are validated.

**How to use it.** Start from the bottleneck and the band trends, then find the same steps on the chart. Check the notable deliveries before quoting them. In the example, Alice counts 42 issues delivered on September 24, the first day of her analysis; but the chart shows no trace of them on that day, and the 85 deliveries she counts in total are all visible later, from September 30. In the end-of-period alert, “issues blocked” means all the issues in progress, not issues flagged as blocked. Finally, compare the report with the [Signals to watch](#signaux-a-surveiller) table, and discuss it with the team using the retro questions.

## Good to know {#bon-a-savoir}

- The chart counts every day, weekends included. A short two-day plateau is therefore not a signal, and the durations read on the chart do not compare directly with the flow times of the other charts, counted in working days.
- The gap between IN and OUT also counts the issues waiting to be started, if a To Do step is shown. Alice’s work in progress does not count them: her 21.1 days and the 37 days read on figure 85 therefore do not measure the same thing.
- The IN and OUT lines depend only on the first and last days of the period. Change the period, and the averages change.
- An issue is counted in only one step at a time: the one it is in on that date.
- The steps and their order come from the workflow of the product: see [2.9 Product settings — Workflow](./produit-reglages.md#flux-dactivite). A step in the wrong category distorts the reading.
- In Table mode, each column is a date: the number of issues per step, then IN (all steps), OUT (Done steps) and their trends.
- The values proposed when the chart opens come from the default settings of the product: see [2.9 Product settings — Default Settings](./produit-reglages.md#reglages-par-defaut).

## See also {#voir-aussi}

[2.5 The charts](./produit-graphiques.md) · [2.5.10 Aging](./graphique-vieillissement.md) · [2.5.8 Flow Time Breakdown](./graphique-flux-par-etape.md) · [2.5.1 Throughput Run](./graphique-suivi-debit.md) · [2.5.7 Flow Time Trend](./graphique-tendance-temps-flux.md) · [2.6 The issues list](./produit-liste-tickets.md) · [2.9 Product settings — Default Settings](./produit-reglages.md#reglages-par-defaut)
