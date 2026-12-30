---
id: serveur-mcp
slug: /serveur-mcp
title: "9.1 Introducing the MCP server"
sidebar_label: "9.1 Introduction"
sidebar_position: 1
guide_version: "8.2"
---

## What it is for {#a-quoi-ca-sert}

The FAP MCP server lets Claude, Anthropic’s assistant, read your Flow Metrics and your DORA Metrics. You ask a question in everyday language, and Claude answers with the figures of FAP. MCP (Model Context Protocol) is the protocol that connects an assistant to an application.

Some questions you can ask:

- “Give me the flow time and throughput of the DEMO project over the last 3 months.”
- “Where is the bottleneck of the DEMO project?”
- “Do the 360 Analysis of the DEMO project.”

## How it works {#comment-ca-marche}

<figure>

![You ask Claude a question; Claude queries the FAP MCP server, which reads your metrics, read-only and with your rights](/img/fiches/serveur-mcp/en/figure-112.png)

<figcaption>Figure 112 – From your question to the figures of FAP</figcaption>
</figure>

- **Read-only**: Claude cannot change anything, neither in FAP nor in Jira.
- **With your rights**: each access is in your name. Claude does not see more than you do.
- **Under the administrator’s control**: they enable MCP access, create the accesses and can revoke them at any time.

## Choose your path {#choisir-votre-parcours}

How you connect Claude depends on your edition of FAP.

| Your edition | How Claude connects | What you need | Your section |
| --- | --- | --- | --- |
| Cloud | A remote connector: you sign in with your FAP account, nothing to install | A remote access in your name | [9.3 Connecting Claude to FAP Cloud](./mcp-connecter-cloud.md) |
| Jira add-on | The extension for Claude Desktop, or the plugin for Claude Code | An MCP key in your name | [9.4 Connecting Claude to the Jira add-on](./mcp-connecter-jira.md) |
| On-Premise | This section is on its way. | This section is on its way. | 9.5 Connecting Claude to FAP On-Premise (coming soon) |

## Who does what {#qui-fait-quoi}

| You are | What you do | Read |
| --- | --- | --- |
| Administrator | You enable MCP access, then create an access for each person. | [9.2 Managing MCP access](./mcp-gerer-acces.md) |
| User | You ask your administrator for an access, then connect Claude. | The section for your edition, in the table above |

## What Claude can read {#ce-que-claude-peut-lire}

Claude has 15 read tools. It chooses on its own the ones that answer your question.

| Topic | Tools | What they give |
| --- | --- | --- |
| Finding your way | 3 | The list of projects, the list of programs, and the context of a project: stages, issue types, period |
| Flow | 7 | The dashboard metrics, the distribution, trend and breakdown by stage of the flow time, the throughput, the efficiency, the age of the work in progress |
| Sprints | 1 | The commitment and velocity of the last sprints of a Scrum project |
| Forecast | 1 | The Monte Carlo simulation: when a number of issues will be done, or how many will be done by a date |
| DORA | 3 | The list of DORA views and programs, the four metrics and their trend |

For a DORA view, each metric comes with its “Top X %” position: the share of teams that do as well or better, according to the DORA 2025 study. A DORA program has no position.

FAP also offers five guided analyses, which chain the right tools for you:

- the flow diagnostic;
- the DORA diagnostic;
- the delivery forecast;
- the Flow and DORA review;
- the 360 Analysis.

## Good to know {#bon-a-savoir}

- The figures of FAP are authoritative. Claude can make mistakes in its own calculations and interpretations: check in FAP before an important decision.
- An access can be limited to some domains, projects, programs or DORA views. If Claude cannot find some data, start there.
- Each call made by Claude is recorded in FAP. See [9.2 Managing MCP access, Reading the audit log](./mcp-gerer-acces.md#journal).

## See also {#voir-aussi}

[1.5 First steps](../1-prise-en-main/premiers-pas.md) · [2.7 The forecast](../2-produits/produit-prevision.md) · [2.8 The 360 Analysis](../2-produits/produit-analyse-360.md) · [9.2 Managing MCP access](./mcp-gerer-acces.md) · [9.3 Connecting Claude to FAP Cloud](./mcp-connecter-cloud.md) · [9.4 Connecting Claude to the Jira add-on](./mcp-connecter-jira.md) · [9.6 Using FAP in Claude](./mcp-utiliser.md) · [9.7 Security and troubleshooting](./mcp-securite-depannage.md)
