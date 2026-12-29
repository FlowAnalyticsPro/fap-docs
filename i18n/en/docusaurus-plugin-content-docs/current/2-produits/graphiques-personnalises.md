---
id: graphiques-personnalises
slug: /graphiques-personnalises
title: "2.5.18 Custom Charts"
sidebar_label: "2.5.18 Custom Charts"
sidebar_position: 5.18
guide_version: "8.1"
video: 7sXTd7x_Zjs
---

## What this screen is for {#a-quoi-sert-cet-ecran}

A custom chart answers a question that the charts provided by FAP do not ask. You choose a field of your issues, a calculation and a chart type; FAP draws the result and keeps it in the chart list of the product.

**When to use a FAP chart?** For everything about flow: throughput, flow time, aging, sprints, due dates. These charts make calculations and draw reference lines, such as percentiles, that a custom chart does not offer. Browse [2.5 The charts](./produit-graphiques.md) first.

**When to create your own?** To count or compare your issues by a field of your tool, or to cross two fields: the issues by step and by priority, for example.

## How to access it {#comment-y-acceder}

Product header › Charts › + New. The button is on the right, above the Custom Charts list.

<figure>

![The Charts screen: on the left, the charts provided by FAP; on the right, the custom charts and the + New button](/img/fiches/graphiques-personnalises/en/figure-106.png)

<figcaption>Figure 106 – The custom charts, on the right of the list, and the + New button</figcaption>
</figure>

## What you see {#ce-que-vous-voyez}

- **On the left, the form**, in four steps: Data, Chart Type, Display options and Name.
- **On the right, the preview.** It appears as soon as you have chosen “Chart by”, the calculation and a type, then changes with each setting. Below it, FAP recalls the filters applied, the period and the number of issues found.
- **At the bottom, the state of the chart.** As long as it is incomplete, FAP writes what is missing (“Missing: …”) and the Save button stays grayed out. Once everything is filled in, the message becomes “Ready to save”.

<figure>

![The New chart form: the Status field is chosen and the list of calculation operations is open](/img/fiches/graphiques-personnalises/en/figure-107.png)

<figcaption>Figure 107 – The creation form, with the calculation operations</figcaption>
</figure>

## Create a chart {#creer-un-graphique}

**1. Choose the data**

- **Chart by**: the field whose values each become a column, a bar or a slice. The list contains the fields of your issues, with their name in your tool: Status, Priority, Sprint… It is long: type the first letters to shorten it.
- **Group by** (optional): a second field, which splits each column by its values, with one color per value.
- **Calculation**: the operation, then what it applies to. The operations are Count, Sum, Average, Median and P85 (the value below which 85 % of the issues fall). Count applies to issues or to projects.

**2. Choose the chart type**

The types that suit your data best carry the Recommended tag. See [Choose the type](#choisir-le-type).

**3. Set the display**

| Option | Default value | Note |
| --- | --- | --- |
| Sort | Automatic | Other choices: Field order, Descending value, Ascending value. Grayed out for lines and stacked areas. |
| Displayed categories | Top 8 + Others | Grayed out when the values of the field have an order, like the steps: grouping them into “Others” would break that order. |
| Date grouping | Weekly | Only useful if one of the two fields is a date. |
| Hide “None” | Not checked | Check it to remove the “None” category from the chart. |

**4. Give it a name**

FAP suggests a title based on your choices, for example “Number of issues by Status and Priority”. You can replace it; it must have at least 3 characters. The description then appears in the chart list, when you hover over the ⓘ icon: write there the question the chart answers.

Finally, click Save. The chart opens right away.

<figure>

![The preview of a stacked column chart, ready to save: the display options, the suggested title and the description on the left](/img/fiches/graphiques-personnalises/en/figure-108.png)

<figcaption>Figure 108 – The stacked column preview, ready to save</figcaption>
</figure>

## Choose the type {#choisir-le-type}

The “Group by” field decides which types are available.

| Group by | Types offered |
| --- | --- |
| Empty | Horizontal bars, Columns, Pareto, Donut, Line, Area |
| Filled in | Stacked columns, Stacked horizontal bars, Side by side, 100% stacked, 100% horizontal bars, Stacked Pareto, Heat map, Lines, Stacked areas |

A grayed type is not available for your data. Hover over it: FAP tells you why, and what to change. For example, Columns needs “Group by” to be empty, and Heat map needs it to be filled in.

A few guidelines for the types with grouping:

- **Compare quantities**: Stacked columns, or Stacked horizontal bars if the names are long.
- **Compare proportions**: 100% stacked or 100% horizontal bars. Be careful: a column with a single issue is as tall as a column with 55, so keep the quantities in mind.
- **Spot a concentration**: Heat map. The darker the cell, the more issues it counts, and the number is written in it.
- **Follow a trend**: Lines or Stacked areas, with a date field. Avoid lines for steps or priorities: a value without issues has no point, and the line runs through it as if it existed.

<figure>

![The heat map of the same data: one cell per step and per priority, the darkest one counts 19 issues](/img/fiches/graphiques-personnalises/en/figure-109.png)

<figcaption>Figure 109 – The same data as a heat map</figcaption>
</figure>

## Read and explore {#lire-et-explorer}

Open a custom chart by clicking its name in the list. Above the chart, FAP recalls its settings and the number of issues found.

- **Filter**: the panel on the left offers, among others, the period, the steps, the issue types, the priorities, the resolutions, the features, the versions, the classes of service, the labels and the story points. The ‹ arrow collapses the panel.
- **Read a value**: hover over a column to see the number of issues of each color.
- **See the issues**: click a color in a column. Its issues appear on the right. You can search the list, or show it in a floating window that you can move and resize.
- **Choose the columns of the list**: click Columns, then check for example Priority, Aging, Cycle Time or Due date.
- **Combine several selections**: turn on Multiple selection, or click while holding the Shift key. The list then presents the issues group by group.
- **Open an issue**: click its row to see its path, step by step. The arrows go to the next issue, and an icon opens it in Jira.
- **Export**: the “…” button, at the top right of the chart, lets you get the chart as an image, get its data, or print it. The button next to it shows the chart in full screen.

<figure>

![Two parts of the horizontal bar chart selected, Dev Done / High and Done / High: their 33 issues are listed on the right](/img/fiches/graphiques-personnalises/en/figure-110.png)

<figcaption>Figure 110 – Two selections combined with Multiple selection: 33 issues</figcaption>
</figure>

## Edit, duplicate, delete {#modifier-dupliquer-supprimer}

The three buttons are at the top right of the open chart.

- **Edit** reopens the form with your settings. Change them, then click Save.
- **Duplicate** opens a copy, named “Copy of…”. FAP does not accept two charts with the same configuration: change at least one setting before you save. A link opens the existing chart.
- **Delete** asks you to confirm and tells you whether the chart is shown in a custom dashboard. Read that line before you click OK.

<figure>

![The deletion confirmation, which states that the chart is not shown in any custom dashboard](/img/fiches/graphiques-personnalises/en/figure-111.png)

<figcaption>Figure 111 – The deletion confirmation</figcaption>
</figure>

## Two examples {#exemples}

### Where does priority work pile up? {#exemple-accumulation}

- **Settings**: Chart by Status, Group by Priority, Count issues, Stacked columns.
- **What figure 108 shows**: out of 87 issues, 55 are finished (Done) and 32 are not. Among these 32 issues, 26 are in Dev Done, including 14 with High priority and 1 Highest.
- **What the team can do with it**: judging by the name of the step, these issues are developed but not yet delivered. Before starting a new issue, look at what blocks the rest of the flow. Click the High color of Dev Done to list the 14 issues and choose which ones to finish first.

### Do our priorities still make a difference? {#exemple-priorites}

- **Settings**: the same, with the 100% stacked type. Duplicate the first chart, then change the type.
- **What the data shows**: among the 55 finished issues, 14 are Highest and 19 High, that is 60 % of the issues in the two highest priorities. Only 5 are Low.
- **What the team can do with it**: if most issues are high priority, priority no longer helps you choose. Discuss it with the Product Owner during backlog refinement.

## Good to know {#bon-a-savoir}

- A custom chart appears in the chart list of the product where you created it.
- You can add it to a custom dashboard, as a card: see [2.9 Product settings — Custom Dashboards](./produit-reglages.md#tableaux-de-bord-personnalises).
- In the list, hover over the ⓘ icon of a chart to see its description, its configuration, its type and the dashboards that use it.
- A custom chart has neither the Analyze with Alice button nor the Table mode. For the figures, hover over the columns or choose the heat map.
- The number of issues depends on the filters. Check the period and the issue types before you compare two charts.
- Colors may change from one chart type to another. Rely on the legend.

## See also {#voir-aussi}

[2.5 The charts](./produit-graphiques.md) · [2.9 Product settings — Custom Dashboards](./produit-reglages.md#tableaux-de-bord-personnalises)
