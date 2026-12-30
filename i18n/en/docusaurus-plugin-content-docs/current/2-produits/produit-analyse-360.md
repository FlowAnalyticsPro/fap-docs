---
id: produit-analyse-360
slug: /produit-analyse-360
title: "2.8 The 360 Analysis"
sidebar_label: "2.8 The 360 Analysis"
sidebar_position: 8
guide_version: "8.1"
video: HDYD18-yRg8
---

## What this screen is for

The 360 Analysis gives a complete review of a product on a single page: an overall verdict, a score for each dimension, the strengths and weaknesses, the correlations between indicators, the risks and recommendations. The figures, levels and scores are calculated by FAP; the analysis texts are written by Alice.

The dashboard gives benchmarks, the charts the detail; the 360 Analysis links the indicators together and draws a diagnosis from them. It is meant for the Scrum Master, the agile coach, the Product Owner or the manager who prepares a retrospective, a performance review or a meeting with the stakeholders.

## How to get there

Product header › 360 Analysis.

## What you see

- **The status banner**, at the top: the state of the Alice analysis and the date of the data, the HTML and PDF export buttons, and the button that starts the analysis.
- **The report header**: the product name and the context of the computation: configured period, configured flow (number of active and wait steps), issue types, sprint cadence, linked DORA views, date of the data.
- **The navigation bar**: one link per part of the report. The colored dot in front of each dimension recalls its level. The bar stays visible while you scroll.
- **Verdict**: the overall score out of 100, the verdict, the number of healthy dimensions, dimensions in warning and critical dimensions, and Alice’s summary, with a positive point and a priority action.
- **360 View**: one card per rated dimension, with its value, its level and its score out of 100, then the strengths and weaknesses.
- **Key indicators**: the essential figures of the product over the period: work in progress, mean throughput, flow time P50 and P85, flow efficiency, blocked issues, defect rate, WIP drain time.
- **One part per dimension** (Throughput, Predictability, Flow time, Flow stability, WIP age, Blockers, Efficiency, Quality): Alice’s analysis, then the indicators, charts and tables that support it.
- **Parts that are not rated**, depending on the data available: forecast, Story Points and cycle time, due dates, epics.
- **Correlations and risks**, **Recommendations and retrospective questions**, and **Limits**, which recalls the precautions for reading the report.

<figure>

![The 360 Analysis: verdict and 360 View](/img/fiches/produit-analyse-360/en/figure-20.png)

<figcaption>Figure 20 – The 360 Analysis: verdict and 360 View</figcaption>
</figure>

## What you can do

- **Start Alice’s analysis**: click Launch the first analysis. In the window that opens, you can give Alice some context (optional, without confidential data), then click AI Analysis. Alice writes the report part by part; the banner shows the progress, for example “Alice is writing the analysis: 2 sections out of 15”. The figures can be consulted in the meantime.
- **Run the analysis again**, after a data update: click New Analysis.
- **Go straight to a part**: click its name in the navigation bar.
- **Read the analysis of a dimension**: in the 360 View, click Read the analysis of Alice under a card; Hide the analysis of Alice closes it.
- **Read a precise value**: hover over a bar or a point of a chart.
- **Export the report**: click HTML or PDF. The file is named after the product and the date; it contains the whole report, Alice’s texts included, and shows the date of the export. It is the format to share with people who have no access to FAP.

<figure>

![Correlations, risks and recommendations](/img/fiches/produit-analyse-360/en/figure-21.png)

<figcaption>Figure 21 – Correlations, risks and recommendations</figcaption>
</figure>

## How to read it

The analysis rates up to nine dimensions: throughput, predictability, flow time, flow stability, WIP age, blockers, efficiency, quality and DORA. Each dimension gets a level: Healthy, Warning, Critical, or Not rated when the data is not sufficient. The reason is then given, for example “fewer than 6 complete cycles”.

The overall verdict sums everything up: flow healthy, under strain, degraded or in crisis.

Read the report from the general to the detail:

1. **The verdict** tells whether the flow is doing well as a whole.
2. **The 360 View** shows where the difficulties are: start with the critical dimensions.
3. **The part of each dimension** explains why, with figures and charts.
4. **The correlations** link the difficulties together: for example, a high defect rate that weighs on predictability. Dealing with the common cause is often more effective than dealing with each dimension separately.
5. **The recommendations** are ranked by priority (High, Medium, Low), with the dimension they target, the estimated effort and the expected impact.

Tell the two sources apart: the figures, levels and scores are calculated by FAP and can be checked in the rest of the application; the texts marked “Written by Alice” are an interpretation, to be discussed with the team.

### A few use cases

| Situation | What you look at | What you conclude |
| --- | --- | --- |
| Preparing a retrospective | Recommendations and retrospective questions | A basis for discussion: keep one or two actions, not all of them. |
| Reviewing with management | Verdict and 360 View, exported as PDF | A shared assessment, with figures and a date. |
| Measuring the effect of an action | A new analysis a few weeks later, compared with the previous export | The score of the targeted dimension should improve; if not, review the action. |
| Getting to know a team | The full report | The strengths to build on and the priorities to address. |

## Good to know

- If Alice is disabled for your instance, the 360 Analysis shows the figures, levels and verdict calculated by FAP, without the analysis texts.
- The DORA dimension is only rated if a DORA view is linked to the product. The quality dimension requires at least one issue type marked Use for bugs (see [2.9, Issue Types](./produit-reglages.md#types-de-tickets)).
- The indicators cover the product’s computation period. The parts marked “Current state” describe the work in progress at the date of the data.
- Durations are expressed in working days, according to the working days of the product.
- The 360 Analysis covers the whole product: the View selector of the dashboard does not apply to it.
- Alice’s analysis is kept until the page is reloaded: after a reload, start a new analysis. To keep a record of an analysis, export the report.
- If the data is refreshed after the analysis, the banner says so: “not up to date: the data has been refreshed since this analysis”. Start a new analysis to update Alice’s texts.
- An exported report shows the date of the data. If it is no longer up to date, run the analysis again.

## See also

[2.4 The dashboards](./produit-tableaux-de-bord.md) · [2.5 The charts](./produit-graphiques.md) · [2.7 The forecast](./produit-prevision.md) · Part 7 — Alice · [2.9 Product settings — Issue Types](./produit-reglages.md#types-de-tickets) · [9.1 Introducing the MCP server](../9-serveur-mcp/serveur-mcp.md)
