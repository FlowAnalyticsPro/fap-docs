---
id: graphique-velocite
slug: /graphique-velocite
title: "2.5.13 Velocity"
sidebar_label: "2.5.13 Velocity"
sidebar_position: 5.13
guide_version: "8.1"
video: WXdImEwuntA
---

## What this chart is for {#a-quoi-sert-ce-graphique}

The Velocity chart compares, sprint after sprint, the work committed at the start of the sprint with the work finished at the end. It answers two questions: how much work does the team usually finish in a sprint, and does it finish what it plans?

It helps prepare the next sprint: the velocity of the last sprints gives a basis for deciding how much the team can take on.

The Velocity chart compares sprints with one another; the [Sprint Burnup](./graphique-sprint-burnup.md) and the [Sprint Burndown](./graphique-sprint-burndown.md) look inside a single sprint. When a sprint differs from the others, open them to see what happened, day after day. The [Throughput Run](./graphique-suivi-debit.md) counts the issues finished per period, regardless of the sprints and of what was planned.

## Who it is for {#pour-qui}

- **Team**: decide at Sprint Planning on a realistic amount of work, based on what it has really finished.
- **Scrum Master, agile coach**: spot a commitment that is regularly too high or an unstable velocity, and discuss it in the retrospective.
- **Product Owner**: estimate how many sprints a part of the backlog requires, with a range rather than a single figure.

## How to get there {#comment-y-acceder}

Product header › Charts › Velocity.

## What you see {#ce-que-vous-voyez}

<figure>

![The Velocity chart of seven sprints in story points, with the details of one sprint: commitment, velocity, velocity average and predictability](/img/fiches/graphique-velocite/en/figure-80.png)

<figcaption>Figure 80 – The Velocity chart</figcaption>
</figure>

| Element | What it shows |
| --- | --- |
| The Commitment column | In light blue, the work planned at the start of the sprint. |
| The Velocity column | In dark blue, in front of the first one, the work finished at the end of the sprint. |
| The Velocity average curve | The average of the velocities, from the first sprint shown to the sprint concerned. |
| The Sprint Predictability curve | As a dotted line, the velocity divided by the commitment, as a percentage. Read it on the right-hand axis. |
| The 50 % and 80 % lines | Two reference lines to read the predictability. |
| The axes | The sprints, from the oldest to the most recent (horizontal axis), the work, in the chosen unit (left-hand axis), and the predictability (right-hand axis). |
| Multiple selection | Above the chart, the switch that lets you list the issues of several columns at once. |
| The Filters panel | On the left: Unit (field) and Sprint(s), then the issue filters. The ‹ arrow collapses the panel. |

## What you can do {#ce-que-vous-pouvez-faire}

The actions common to all charts (filter, show the table, see the detail of an issue) are described in [2.5 The charts](./produit-graphiques.md). The list of issues and the detailed view of an issue work as in the [Throughput Run](./graphique-suivi-debit.md#ce-que-vous-pouvez-faire). Specific to this chart:

- **Choose the unit**: in Unit (field), measure the work in Story Points, in number of Issues, or with another field of your issues.
- **Choose the sprints**: in Sprint(s), tick the ones to compare, then Apply. Select All ticks them all at once. Unselect All keeps only the most recent one: at least one is required.
- **Filter the issues**: type, priority, resolution, feature, version, component, label and story points, then Apply. Reset Filters goes back to the default values.
- **Read the details of a sprint**: hover over it to see its commitment, its velocity, its velocity average and its predictability.
- **List the issues of a column**: click it. The list opens on the right. The Velocity column gives the finished issues, the Commitment column the planned issues. The title of the list recalls the chosen sprint and column.
- **List the issues of several columns**: turn on Multiple selection, or use Shift + click. The list shows the number of columns selected and groups the issues by column.
- **Hide a series**: click its name in the legend, for example Commitment to keep only the velocity. The scale adjusts. A second click shows it again.
- **Export the chart**: the … button exports it as an image (PNG, JPG, SVG or PDF) or as data (JSON, CSV, XLSX, HTML or PDF), or prints it (Print); the icon next to it shows it in full screen.

<figure>

![Seven sprints measured in number of issues, with the Reset Filters and Apply buttons](/img/fiches/graphique-velocite/en/figure-81.png)

<figcaption>Figure 81 – Seven sprints, in number of issues</figcaption>
</figure>

<figure>

![The issues of the Velocity columns of three sprints, grouped by column](/img/fiches/graphique-velocite/en/figure-82.png)

<figcaption>Figure 82 – The issues of several selected columns</figcaption>
</figure>

<figure>

![The detailed view of an issue finished after going through four sprints, with the tooltip of the Open the issue in Jira button](/img/fiches/graphique-velocite/en/figure-83.png)

<figcaption>Figure 83 – The detailed view of an issue</figcaption>
</figure>

## How to read it {#comment-le-lire}

Read the chart in four steps:

1. **The velocity, sprint after sprint**: is it stable, rising, falling? Look at all the sprints, not only the last one.
2. **The gap between commitment and velocity**: this is the predictability. At 100 %, the team finished as much as it had planned. If the gap keeps going the same way, it is the way of planning that needs a review, not one sprint in particular.
3. **The spread**: the gap between the weakest and the strongest sprint. The larger it is, the less the average helps you plan.
4. **The velocity average**: an order of magnitude for the next sprint, to be adjusted for absences and public holidays.

Take figure 81. Over seven sprints, the team committed to 218 issues and finished 104, about 15 per sprint on average. In sprint 142, it finishes the 27 issues planned: 100 %. In sprint 143, it plans only 8 and finishes 11, or 138 %: work was added during the sprint. In sprint 144, it goes back up to 37 issues and finishes 11, or 30 %. The velocity is the same in sprints 143 and 144: what changed is the commitment. In sprint 145, it plans 40 and finishes 8, or 20 %. Planning is therefore the first thing to discuss, before the pace of the team.

A predictability of 100 % is not a goal in itself: planning very little is enough to reach it. Always read it together with the velocity.

A sprint in progress is not over: its velocity can still rise. Do not compare it with the others.

Velocity is specific to one team: its story points are not worth the same as those of another team. It is used to plan, not to compare teams or to set a target. A team that is asked to raise its velocity often ends up raising its estimates.

## Use cases {#cas-dusage}

| Situation | What the chart shows | What you conclude |
| --- | --- | --- |
| The team prepares the next sprint. | A similar velocity from one sprint to the next. | Commit to around the average, taking absences into account. |
| The team never finishes what it plans. | A commitment above the velocity in every sprint. | Start from past velocity rather than from the wish to take everything, and keep a margin for the unexpected. |
| The Product Owner wants to know when a part of the backlog will be finished. | Weak sprints and strong sprints. | Work out two scenarios, with the low velocity and the high velocity, then confirm with [the forecast](./produit-prevision.md). |
| One sprint is far below the others. | A single dip, then a return to the usual level. | Look for the cause in that sprint with the Sprint Burnup, without changing the way of planning. |
| The team has changed members. | A velocity that moves to another level and stays there. | Keep only the sprints after the change to plan what comes next. |

## Signals to watch {#signaux-a-surveiller}

| Signal | What it may indicate |
| --- | --- |
| A predictability below 50 % several sprints in a row | Optimistic planning, unexpected work not counted or work carried over from sprint to sprint. |
| A predictability above 100 % | A commitment that is too cautious, or a lot of work added during the sprint. |
| A velocity that goes up and down | Issues that are too large, finished just before or just after the end of the sprint. |
| A velocity that falls several sprints in a row | Blockers, technical debt, interruptions or a smaller team. |
| A velocity that rises in story points, but not in issues | Estimates that go up, rather than more work finished. |
| A commitment that varies a lot from one sprint to the next | Sprints prepared without looking at the previous ones. |

## Alice’s analysis {#lanalyse-dalice}

On this chart, Alice compares the commitment and the velocity of each sprint and suggests a basis for planning the next one. The top of her report recalls the average velocity, the issue types and the filters. A note may say that the analysis is limited to the last 3 months. The report includes:

- **Synthesis**: the predictability, the gap between what is planned and what is finished, and the main conclusion.
- **Overview**: the average velocity, the average commitment and the average predictability, with an assessment of the velocity and of the predictability.
- **Phases**: the periods that stand out, with their average predictability.
- **Engagement vs Velocity by sprint**: for each sprint, the commitment (called Engagement in the report), the velocity, the gap, the predictability, the cumulative average and a status.
- **Recommended planning basis**: the range advised for the next sprint, and the reason for it.
- **Identified risks**, with their likelihood and impact, **Recommendations**, ranked by priority, **Retro questions** and **Analysis limits**.

The report can be downloaded as HTML or PDF.

<figure>

![Alice’s analysis of the Velocity chart, with the commitment, the velocity, the gap and the status of the sprints](/img/fiches/graphique-velocite/en/figure-84.png)

<figcaption>Figure 84 – Alice’s analysis of the Velocity chart</figcaption>
</figure>

**Example.** On the seven sprints of figure 80, in story points, Alice finds an average commitment of 185.3 for an average velocity of 78. The average predictability is 45 %, and no sprint reaches 100 %. Two sprints stand out, with 154 and 144 points finished, but the last two fall back to 67 and 57. She therefore recommends planning on a basis of 57 to 67 points for the next sprint, rather than on the average of 78. Among her retrospective questions: why does the team keep committing to more than 200 points when it finishes around 60?

**How to use it.** Start from the recommended planning basis and compare it with what you know about the next sprint: absences, public holidays, work already started. In the example, the last three sprints finish 50.7 points on average: the low end of the range is safer. Then compare the phases with the [Signals to watch](#signaux-a-surveiller) table, and discuss them with the team using the retrospective questions. Alice knows neither the absences nor the work added during the sprint: she says so in the analysis limits. The report may write “issues” next to its figures even when the chart is in story points: rely on the unit chosen in the filters.

## Good to know {#bon-a-savoir}

- An issue only counts in the velocity once it is finished: “almost done” work counts for zero in that sprint.
- The velocity average depends on the sprints ticked: it starts from the first sprint shown. It therefore changes if you add or remove some.
- The average predictability of several sprints can mislead: a sprint at 138 % makes up for another at 30 %. Look at each sprint.
- In story points, the large issues weigh more; in number of issues, they all count the same. Compare the two readings before you conclude.
- In Table mode, each column is a sprint, with the commitment, the velocity, the predictability and the average.
- The values proposed when the chart opens come from the default settings of the product: see [2.9 Product settings — Default Settings](./produit-reglages.md#reglages-par-defaut).

## See also {#voir-aussi}

[2.5 The charts](./produit-graphiques.md) · [2.5.11 Sprint Burnup](./graphique-sprint-burnup.md) · [2.5.12 Sprint Burndown](./graphique-sprint-burndown.md) · [2.5.1 Throughput Run](./graphique-suivi-debit.md) · [2.5.17 Story Point vs Cycle Time](./graphique-poids-tickets-temps-cycle.md) · [2.4 The dashboards](./produit-tableaux-de-bord.md) — Scrum Predict. card · [2.7 The forecast](./produit-prevision.md) · [2.9 Product settings — Default Settings](./produit-reglages.md#reglages-par-defaut)
