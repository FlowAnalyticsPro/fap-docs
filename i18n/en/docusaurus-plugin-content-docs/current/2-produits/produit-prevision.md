---
id: produit-prevision
slug: /produit-prevision
title: "2.7 The forecast"
sidebar_label: "2.7 The forecast"
sidebar_position: 7
guide_version: "8.1"
video: XEZru95MyN8
---

## What this screen is for

The forecast answers two questions, based on the team’s past throughput:

- **How many** issues will we have completed by a given date?
- **When** will we have completed a given number of issues?

FAP uses a Monte Carlo simulation: it replays the team’s actual pace thousands of times and derives probabilities from it. Instead of a single figure, you get a result with a confidence level, without having to estimate each issue. It is the tool of the Product Owner, the Scrum Master or the delivery manager who has to commit to a scope or a date.

## How to get there

Product header › Forecast.

## What you see

- **Two tabs**: Monte Carlo - How Many and Monte Carlo - When.
- **The input data**, on the left: the filters on the issues taken into account and the period, that is the throughput history used for the simulation. Its end date is shown under the field.
- **The simulation**: the horizon of the forecast. For How Many, a start date and an end date; for When, a start date and the number of issues to complete.
- **The chart**: the probability of completing each number of issues (How Many) or of finishing on each date (When). The bars are colored according to the confidence level reached.
- **The legend**, under the chart: the result for four confidence levels, 95 %, 85 %, 75 % and 50 %.

<figure>

![The How Many forecast](/img/fiches/produit-prevision/en/figure-18.png)

<figcaption>Figure 18 – The How Many forecast</figcaption>
</figure>

## What you can do

- **Choose the question**: click Monte Carlo - How Many or Monte Carlo - When.
- **Choose the period**: 1 month ago, 3 months ago or 6 months ago. Pick a recent period that reflects how the team works today.
- **Filter the issues taken into account**: version, feature, component, label, sprint, issue type.
- **Set the simulation**:
  - for How Many, FAP suggests today’s date and the date one month later; change them if needed. The end date cannot go beyond the length of the period: with 3 months ago, the forecast covers 3 months at most;
  - for When, FAP suggests today’s date and the number of issues to do and in progress; change them if needed.

  Then click Apply. Reset Filters goes back to the default values.
- **Read a precise probability**: hover over a bar, for example “46.77 % probability to complete 84 issues”.
- **Export the chart**: the “…” menu offers Image (PNG, JPG, SVG, PDF), Data (JSON, CSV, XLSX, HTML, PDF) and Print. The full-screen icon shows the chart in full screen.

<figure>

![The When forecast](/img/fiches/produit-prevision/en/figure-19.png)

<figcaption>Figure 19 – The When forecast</figcaption>
</figure>

## How to read it

Each result is given with four confidence levels: 50 %, 75 %, 85 % and 95 %.

- For How Many, the number at 85 % means: in 85 % of the simulations, at least this number of issues is completed. The legend shows it with “(at least)”.
- For When, the date at 85 % means: in 85 % of the simulations, the work is completed on this date or before. The legend shows it with “(at the latest)”.

For a commitment, use 85 % or 95 %. The 50 % level is a one-in-two chance.

The higher the confidence you ask for, the more cautious the result: fewer issues for How Many, a later date for When. The gap between 50 % and 95 % measures the uncertainty: the wider it is, the less regular the team’s pace.

Example: in figure 18, the team has an 85 % chance of completing at least 61 issues by March 2, but only a one-in-two chance of completing 82. In figure 19, for the 39 remaining issues, January 25 is a safe date at 95 %, January 3 a 50 % bet.

### A few use cases

| Situation | What you do | What you conclude |
| --- | --- | --- |
| A fixed-date delivery | How Many, with the delivery date as the end date | The number of issues at 85 % gives a realistic scope: prioritize the backlog accordingly. |
| A version to complete | When, filtered on the version, with the number of issues it has left | The date at 85 % or 95 % is the one to announce. |
| Tracking a commitment | The same forecast, run again every week | A date that moves back signals added work or lower throughput: discuss it early with the stakeholders. |

## Good to know

- The simulation assumes that the team keeps the same pace. If its organization changes, the forecast loses its value.
- The simulation counts issues, not their size: the more the upcoming issues look like those of the period, the more reliable it is.
- Work added along the way, new issues or bugs, is not counted in the number to complete: keep a margin.
- If no issue was completed over the period, the simulation cannot be computed: a message says so. With fewer than 20 issues to analyze, a warning appears.
- The days of the simulation are working days, according to the working days set for the product: “Total Issues Completed in 62 Days” counts 62 working days. See [2.9 Product settings, Working Days](./produit-reglages.md#jours-ouvres).
- The simulation is based on random draws: two successive computations can differ slightly, for example by one day.
- The View selector of the dashboard has no effect on the forecast: use its own filters.

## See also

[2.4 The dashboards](./produit-tableaux-de-bord.md) — Forecast card · [2.5.1 Throughput Run](./graphique-suivi-debit.md) · [2.8 The 360 Analysis](./produit-analyse-360.md) · [9.1 Introducing the MCP server](../9-serveur-mcp/serveur-mcp.md)
