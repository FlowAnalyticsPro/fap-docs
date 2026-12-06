---
id: produit-liste-tickets
slug: /produit-liste-tickets
title: "2.6 The issues list"
sidebar_label: "2.6 The issues list"
sidebar_position: 6
guide_version: "8.1"
video: IHlQil_lOcg
---

## What this screen is for

The issues list shows the details of the product’s issues, with their dates and their flow times. It helps you understand the figures: find the longest, the oldest or the most blocked issues.

## How to get there

Product header › Issues List.

## What you see

- **The search and filter bar**: the search, the filters, Reset and Apply, then the number of issues shown out of the total, for example “20/395 Issues”, and the column configuration and export buttons.
- **The table**: one row per issue. Depending on the columns you choose, it shows in particular the key, the summary, the issue type, the status and the step, the due date and the resolution date, the lead time, reaction time, cycle time and flagged time, the aging and the time spent in each workflow step.

<figure>

![The issues list, with filters](/img/fiches/produit-liste-tickets/en/figure-16.png)

<figcaption>Figure 16 – The issues list, with filters</figcaption>
</figure>

## What you can do

- **Search for an issue** by its key or its summary.
- **Filter the list**: choose a field in Filter, for example the type, the step, the status, the fix version or the feature, then its values, and click Apply. The bin next to a filter removes it; Reset removes them all.
- **Choose the columns shown**: click the gear icon. Drag the fields and the workflow steps into the list of columns, put them in the order you want, then click Confirm.
- **Sort** by clicking a column header.
- **Open the detail of an issue**: click its row. The detail gathers the essentials of the issue: its main times depending on its state (flow times and efficiency, aging, flagged time), its path through the workflow, step by step, with the date it entered each step, the duration and the distribution, then its planning, classification and tracking. Esc or Close closes the detail.
- **View the issue in Jira**: click the icon at the end of the row, or the one in the issue detail.
- **Export the list**: click the download icon, then choose CSV, Microsoft Excel or JSON.

<figure>

![The detail of an issue](/img/fiches/produit-liste-tickets/en/figure-17.png)

<figcaption>Figure 17 – The detail of an issue</figcaption>
</figure>

## Good to know

- Times are computed with the working days set for the product. See [2.9 Product settings, Working Days](./produit-reglages.md#jours-ouvres).
- In the Due Date column, a gap shown in red after the date means that the due date has passed.

## See also

[2.4 The dashboards](./produit-tableaux-de-bord.md) · [2.9 Product settings — Working Days](./produit-reglages.md#jours-ouvres)
