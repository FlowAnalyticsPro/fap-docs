---
id: produit-reglages
slug: /produit-reglages
title: "2.9 Product settings"
sidebar_label: "2.9 Product settings"
sidebar_position: 9
guide_version: "8.1"
video: C_P0xkBiYUA
---

## What this screen is for

The settings define how FAP reads the product’s data and computes its metrics: the computation period, the issue types taken into account, the workflow, the team’s calendar. They also let you create custom dashboards and set KPI goals.

Accurate settings are the condition for reliable figures: a badly split workflow or a wrong calendar distorts all the flow times. This screen is for the person who configures the product in FAP and keeps it up to date: Scrum Master, agile coach, Product Owner or administrator.

## How to get there

Product header › Settings. The settings are organized in tabs and open on Product infos. In the tabs that have one, click Apply to save your changes; Close goes back to the product.

<figure>

![The product settings: the Product infos tab](/img/fiches/produit-reglages/en/figure-22.png)

<figcaption>Figure 22 – The product settings: the Product infos tab</figcaption>
</figure>

## Product infos {#informations-produit}

This tab shows the type of the product (project, Scrum board or Kanban board), its name, its Jira project key or its JQL query, the date of the last refresh, the configured computation period and the exact dates it covers.

**The computation period** applies to all the product’s metrics. To change it, click Change Computation Period and choose: 1 month, 3 months, 6 months, 1 year, Full (the whole history), Custom (a start date and an end date) or Start (a start date). The metrics are recalculated as soon as you confirm.

The Update Loading Credentials button is used when the credentials for connecting to the data source have changed.

Tip: 3 to 6 months is usually enough. A period that is too long mixes old and recent ways of working; a period that is too short gives too few completed issues for reliable statistics. After a major change (new team, new workflow), start from the date of the change with Start.

## Issue Types {#types-de-tickets}

For each issue type of the product, indicate:

- **Use for KPI calculation**: the type is taken into account in the calculation. At least one type must be checked.
- **Use for bugs**: the type represents a defect. It is used for the defect rate and for the Quality dimension of the 360 Analysis.

The Custom Fields area lets you indicate the Jira field that holds the class of service.

Tip: only keep the types that represent the work the team delivers. Leave out sub-tasks and epics: epics last much longer than the other issues and would distort the flow times.

## Workflow {#flux-dactivite}

FAP maps the steps of your tool to three categories:

- **To Do**: the steps before the work starts. The time spent here is the reaction time.
- **WIP**: the steps where the work is in progress. The time spent here is the cycle time.
- **Done**: the steps where the work is finished. An issue that reaches them counts in the throughput and in the flow times.

Drag each step from the Unmapped Steps area to the right category, then order the steps in the order of the workflow. Add All and Remove All move all the steps of a category at once. Each category must contain at least one step.

For each WIP step, the switch indicates whether it is **active work** (development, code review, test) or **waiting** (“ready for…” steps, queues, external validation). This distinction is used to compute the efficiency. At least one step must be active.

<figure>

![The Workflow tab](/img/fiches/produit-reglages/en/figure-23.png)

<figcaption>Figure 23 – The Workflow tab</figcaption>
</figure>

Tip: come back to this tab whenever the workflow changes in Jira. A new step lands in Unmapped Steps until you map it. Be honest about the waiting steps: a low efficiency is not the team’s fault, it shows that the work waits between two steps, often the first lead for improvement.

## Working Days {#jours-ouvres}

Flow times are counted in working days. By default, the product uses the working days of the instance. You can define settings specific to the product:

- the time zone;
- the workweek: morning and afternoon hours, and the days worked;
- non-working days and public holidays: choose the country, the state or region and the type of days (public holidays only, public and bank holidays, or all types), switch off a day that does not apply to the team, or add a date specific to the team with Add a date.

The Reset to Instance Defaults button cancels the settings specific to the product.

Tip: set a calendar per product when teams work in different countries or time zones, and add the team’s closing days. Otherwise, an issue that stayed in progress during a long weekend or a closure seems to have waited.

## Default Settings {#reglages-par-defaut}

This tab defines what the dashboards and the charts show when they open:

- **Dashboards**: the unit of the Scrum Predictability, the Throughput Cycle and the grouping of the Flow Time By card.
- **Charts**: the period, the cycle, the begin and end steps taken into account, and the filters offered: issue types, features, versions, labels, sprints, components, priorities, resolutions, Story Points and due dates.

Tip: align the throughput cycle with the team’s rhythm, for example the length of the sprint, so that the figures speak to everyone.

## Custom Dashboards {#tableaux-de-bord-personnalises}

A custom dashboard brings together the cards of your choice: metrics, charts, custom charts, forecasts, and depending on the product DORA Metrics of a linked view and assessments.

The tab lists the product’s dashboards, with their owner and their access level. Details shows the cards of each one. You can filter them by access level or by card type.

To create a dashboard:

1. Click Create Dashboard, then give it a name and, if needed, a description.
2. Choose its access level: Private (only you can view and edit it), Shared - Read Only or Shared - Editable.
3. Drag and drop cards from the library. Adjust the size of each card, in rows and columns.
4. Click Save.

<figure>

![Creating a custom dashboard](/img/fiches/produit-reglages/en/figure-24.png)

<figcaption>Figure 24 – Creating a custom dashboard</figcaption>
</figure>

You can also display, edit, duplicate or delete a dashboard. The default dashboard cannot be edited, but it can be duplicated: it is a good starting point. A custom dashboard is then selected in the product dashboard (see [2.4 The dashboards](./produit-tableaux-de-bord.md)).

Tip: build one dashboard per purpose rather than one dashboard that shows everything. For example, a “Sprint review” dashboard with the throughput, the throughput run, the aging and the forecast, shared read-only with the stakeholders.

## KPI’s Goals {#objectifs-de-performance}

Set a maximum or minimum value for each KPI:

- maximum, in days: lead time, reaction time, cycle time and aging;
- minimum: efficiency and Scrum Predictability, as a percentage; throughput, in issues per period;
- maximum, as a percentage: defect.

Next to each value, FAP shows the three ranges that follow from it: green, orange and red. The dashboard cards are then compared with these goals.

<figure>

![The KPI’s Goals tab](/img/fiches/produit-reglages/en/figure-25.png)

<figcaption>Figure 25 – The KPI’s Goals tab</figcaption>
</figure>

Tip: start from the product’s current figures rather than from an ideal. A cycle time goal close to the current 85th percentile, then tightened as improvements come, motivates more than an out-of-reach target. Set the goals with the team: they are landmarks for the discussion, not quotas.

## Log {#journal}

The log lists the messages recorded for the product, for example during a data update: level, item concerned, reason, date, and fix date once the problem is solved. Filter by level, item or reason, and click the icon of a message to read its details.

When something goes wrong, it is the first place to check. If the product header shows that the update failed, the details of the message give the cause, for example invalid credentials for the data source.

## When to come back to the settings

- **The workflow has changed in Jira**: map the new steps in Workflow.
- **The team changes its rhythm or its way of working**: adjust the computation period to keep only the new way of working.
- **A long weekend, a closure, a new country**: update the working days.
- **A review or a meeting with the stakeholders to prepare**: create a custom dashboard.
- **The data is no longer updated**: check the log.

## Good to know

- A change of the computation period triggers the calculation as soon as you confirm. A change of the issue types, the workflow or the working days is recalculated when you close the settings.
- If you leave a tab without applying your changes, FAP asks you to confirm.
- To create a custom chart, open Charts › Manage: see [2.5.18 Custom Charts](./graphiques-personnalises.md).

## See also

[2.3 The initial configuration](./premiere-configuration.md) · [2.4 The dashboards](./produit-tableaux-de-bord.md) · [2.5 The charts](./produit-graphiques.md) · [2.5.18 Custom Charts](./graphiques-personnalises.md) · Part 8 — Administration, Working days and hours
