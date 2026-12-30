---
id: mcp-utiliser
slug: /mcp-utiliser
title: "9.6 Using FAP in Claude"
sidebar_label: "9.6 Using FAP in Claude"
sidebar_position: 6
guide_version: "8.2"
---

Once Claude is connected, you ask your questions in everyday language. Claude chooses the useful FAP tools and answers with the figures of FAP.

If Claude is not connected yet, start with the section for your edition: [9.3 FAP Cloud](./mcp-connecter-cloud.md) or [9.4 Jira add-on](./mcp-connecter-jira.md).

## Asking a question {#poser-une-question}

1. Open a conversation in Claude.
2. First ask: “Which FAP projects can you read?”
3. Ask your question, naming the project and the period.

| You want to | Ask for example |
| --- | --- |
| See the key figures | “Give me the flow time and throughput of the DEMO project over the last 3 months.” |
| Find what slows you down | “Where is the bottleneck of the DEMO project?” |
| Spot the issues that are aging | “Which issues in progress in the DEMO project are abnormally old?” |
| Forecast a delivery | “When will the DEMO project have finished 20 issues?” |
| Follow your deployments | “What are the DORA Metrics of the DEMO view, and how are they changing?” |

You can carry on in the same conversation: refine the period, ask for an explanation, compare two projects.

## Running a guided analysis {#analyses-guidees}

A guided analysis chains the right tools for you and gives a summary with recommendations.

| Analysis | What it gives you |
| --- | --- |
| **FAP flow diagnostic** | The state of the flow of a project: flow time, throughput, work in progress, slowest stage |
| **FAP DORA diagnostic** | The four DORA Metrics of a view or a program, and the weakest one |
| **FAP delivery forecast** | When a number of issues will be done, or how many will be done by a date |
| **FAP Flow and DORA review** | The combined review of the flow of a project and of its DORA view |
| **FAP 360 analysis** | The 360 Analysis of a project: verdict, dimensions, forecast and recommendations |

**From the Claude menu**

1. In the input box, click the **+** button.
2. Click **Connectors**.
3. Click **Add from Flow Analytics Pro**.
4. Choose the analysis.
5. Fill in the project.
6. Send.

**In one sentence**

Simply ask: “Do the 360 Analysis of the DEMO project.”

## Getting a chart {#graphiques}

Ask Claude for it: “Show me the trend of the throughput of the DEMO project as a chart.” Claude draws the chart from the figures of FAP.

For the charts of FAP themselves, open [2.5 Charts](../2-produits/produit-graphiques.md).

## Reading the answer properly {#lire-la-reponse}

- **The figures of FAP are authoritative.** Claude can make mistakes in its own calculations and interpretations: check in FAP before an important decision.
- **A forecast is a probability**, not a promise. See [2.7 The forecast](../2-produits/produit-prevision.md).
- **Durations are in working days**, except the DORA durations, in calendar days and hours.
- **The “Top X %” position** of a DORA metric is the share of teams that do as well or better. The smaller it is, the better.

## Good to know {#bon-a-savoir}

- Claude only reads: it cannot change anything, neither in FAP nor in Jira.
- If Claude cannot find a project or some data, your access may be limited. See [9.7 Error messages](./mcp-securite-depannage.md#messages-erreur).

## See also {#voir-aussi}

[9.1 Introducing the MCP server](./serveur-mcp.md) · [9.7 Security and troubleshooting](./mcp-securite-depannage.md) · [2.7 The forecast](../2-produits/produit-prevision.md) · [2.8 The 360 Analysis](../2-produits/produit-analyse-360.md)
