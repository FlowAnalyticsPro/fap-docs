---
id: acces-mcp
slug: /acces-mcp
title: "8.5 MCP access"
sidebar_label: "8.5 MCP access"
sidebar_position: 5
guide_version: "8.1"
editions: [cloud, on-premise]
help:
  objective: "Open the metrics of the instance to AI assistants such as Claude, through the MCP protocol, and keep track of every access."
  keyPoints:
    - "A remote access is enough for claude.ai, Claude Desktop, the mobile app and Claude Code: the person signs in with their FAP account, with nothing to install."
    - "A key is used by the Claude Code plugin and the Claude Desktop extension, downloaded from the Download the plugin tab."
    - "Each access is personal, carries the rights of its beneficiary, and every call is recorded in the audit log."
  video: false
---

## What this screen is for

MCP (Model Context Protocol) is the protocol that lets an AI assistant read the data of an application. With MCP access, a person in your organization can query FAP from Claude, in plain language: “Where is the bottleneck of the Payment project?”, “When will the 40 tickets of the release be done?”, “Run the 360 Analysis of the team”.

The FAP MCP server is **read-only**: Claude reads the Flow Metrics (flow time, throughput, work in progress, efficiency, forecast, velocity) and the DORA Metrics, but changes nothing in FAP. The figures are computed by FAP, as in the dashboards.

This screen is for the administrators of the instance. It is used to enable MCP access, to create the accesses of the people who need one, to download the plugin and the extension for Claude, and to consult the audit log of the calls. The person then connects Claude themselves: see section [8.6 Connect Claude to FAP](./connecter-claude.md).

## How to open it

Instance settings › MCP access tab, next to the AI (Alice) and Working days and hours tabs. The tab is visible to administrators only (Admin and SuperAdmin roles).

The screen has three tabs: **Keys**, **Audit log** and **Download the plugin**.

<!-- Figure to add: static/img/fiches/acces-mcp/en/figure-1.png
<figure>

![The Keys tab of the MCP access page, with the remote accesses and their connections](/img/fiches/acces-mcp/en/figure-1.png)

<figcaption>Figure – The Keys tab of the MCP access page, with the remote accesses and their connections</figcaption>
</figure>
-->

## Enable MCP access

The switch at the top of the screen enables MCP access for the whole instance. It is disabled by default, and each change asks for a confirmation.

Disabling MCP access immediately cuts off every key and every remote access of the instance: no assistant reads data any more. They are not revoked, though: they work again when MCP access is enabled again, if they have not expired in the meantime.

## Key or remote access?

FAP offers two ways to give a person access. In both cases, the access is personal and carries **the rights of its beneficiary**, never those of the administrator who creates it.

| | Remote access | Key |
| --- | --- | --- |
| For | claude.ai (browser and mobile), Claude Desktop and Claude Code, with nothing to install | The plugin for Claude Code, the extension for Claude Desktop, and other MCP-compatible software |
| What the person receives | Nothing: they connect Claude with their own FAP account | A `fap_mcp_…` secret, which you send them |
| How many | One active remote access per person | As many as needed |

Tip: prefer the remote access. There is no file to install and no secret to send, and the person signs in as they do in FAP (e-mail and password, Google, Microsoft, Atlassian or company SSO).

## Create a remote access

1. In the Keys tab, click **Create a remote access**.
2. Fill in the window:
   - **Name**: a name that lets you recognize the access, for example “Claude — Marie”.
   - **Beneficiary**: the person who will use the access, chosen among the members of the instance.
   - **Expiration**: from 1 to 365 days, 90 by default.
   - **Domains**: Flow Metrics, DORA Metrics, or both.
   - **Restrictions (optional)**: tick Limit the key to some resources to open only some projects, programs, DORA views or DORA programs. Without a restriction, the access opens everything the beneficiary can see.
3. Click **Create the remote access**.

No key is shown: simply tell the person that they can connect Claude, and give them the connector address (see section [8.6](./connecter-claude.md)). If they already have an active remote access, the creation is refused: revoke the first one first.

<!-- Figure to add: static/img/fiches/acces-mcp/en/figure-2.png
<figure>

![The Create a remote access window](/img/fiches/acces-mcp/en/figure-2.png)

<figcaption>Figure – The Create a remote access window</figcaption>
</figure>
-->

## Create a key

1. In the Keys tab, click **Create a key**.
2. Fill in the same fields as for a remote access: name, beneficiary, expiration, domains and restrictions.
3. Confirm. The key (`fap_mcp_…`) is shown **only once**, with a Copy button.

Send the key to the beneficiary through a secure channel, never in a ticket or a public channel. Once the window is closed, the key cannot be retrieved: if it is lost, revoke it and create a new one.

## Follow and revoke accesses

The list of the Keys tab shows for each access its type (Key or Remote access), its status (Active, Expired, Revoked), its beneficiary, its creator, its domains, its restrictions, its creation and expiry dates, and its last use.

Under each remote access, the **Connections** area lists the software the person has connected, for example “Claude” for claude.ai and Claude Desktop, or “Claude Code”. As long as they have not connected, the area says “No connection yet”.

- **Revoke the connection** cuts off one piece of software only, for example after a computer is lost. The other connections stay active, and the person can connect again.
- **Revoke** cuts off the whole access, with all its connections. This cannot be undone.

An access cannot be changed: to change its domains, restrictions or duration, revoke it and create a new one.

## Download the plugin and the extension

The plugin and the extension are only used with a key. With a remote access, there is nothing to download.

1. Open the **Download the plugin** tab. It shows the available version and, for each file, its size and its SHA-256 fingerprint:
   - **Plugin for Claude Code**: `flow-analytics-pro-<version>.zip`;
   - **Extension for Claude Desktop**: `flow-analytics-pro-<version>.mcpb`.
2. Click **Download** next to the file you need.
3. Give the file to the users through an internal channel, with its fingerprint, which lets them check that it has not been modified.

These files are for your organization only: do not publish them. The plugin also contains the FAP guided analyses (flow diagnostic, DORA diagnostic, forecast, Flow and DORA review, 360 Analysis), which you can add to your Claude organization: see section [8.6](./connecter-claude.md#analyses-guidees).

Updates are not automatic: when a new version arrives, the tab shows how many people still use an older version. Give them the new one.

<!-- Figure to add: static/img/fiches/acces-mcp/en/figure-3.png
<figure>

![The Download the plugin tab](/img/fiches/acces-mcp/en/figure-3.png)

<figcaption>Figure – The Download the plugin tab</figcaption>
</figure>
-->

## Consult the audit log

The **Audit log** tab records every call made with a key or a remote access, and every administration action: date, category, result, person, key or remote access, tool or action, resources consulted and client software.

- **Filters**: Person, Key or remote access, Client tool (remote), Tool or action, Resource type, Result and period (From, To). Click Filter to apply, and Reset to clear everything.
- **Details**: the sheet of an event also gives the requested parameters, the reason of a refusal, the version of the client software, the duration and the IP address, and a request identifier to give to support.
- **Export CSV**: the filtered events, 10,000 at most, in a file that opens directly in Excel.

The audit log is kept 365 days by default. It never records keys, connection tokens, the content of the answers or the conversations with the assistant. Its consultations and exports are themselves logged.

<!-- Figure to add: static/img/fiches/acces-mcp/en/figure-4.png
<figure>

![The Audit log tab, with its filters](/img/fiches/acces-mcp/en/figure-4.png)

<figcaption>Figure – The Audit log tab, with its filters</figcaption>
</figure>
-->

## E-mail alerts

The administrators of the instance receive an e-mail when an access is used in an unusual way or is about to expire:

- **New client tool**: an access is used for the first time from a new piece of software. Normal right after the setup; otherwise, check with the beneficiary.
- **Repeated authentication failures**: a key is refused at least 5 times in 15 minutes. A piece of software may still be using an old key.
- **Unusual call volume**: more than 500 calls in one hour. An assistant or a script may be calling FAP in a loop.
- **Key expiring within 7 days**: also applies to remote accesses. An access cannot be extended: create a new one if the person still needs it.

Each alert also appears in the audit log.

## Good to know

- **Jira add-on**: MCP access is not available in the Jira add-on yet. It is planned in a future version.
- **On-Premise**: the Create a remote access button only appears if the host of FAP has deployed the remote MCP service. If the screen says that MCP access is not available on this server, this is also a setting of the host.
- **No accessible project**: an access without restriction opens the projects and programs the beneficiary is a **member** of. If Claude finds no project, first check that the beneficiary is a member of at least one project, then the restrictions of the access.
- **Data sent to the assistant**: aggregated figures, the names of the projects, steps, issue types and views, and a few issue keys. No person’s name and no e-mail address. This data is then processed by the assistant’s provider chosen by your organization, under its own terms.
- **Inform people**: the access is personal and every call is logged. Tell the person you open an access for.

## See also

[8.6 Connect Claude to FAP](./connecter-claude.md) · [1.3 Logging in to FAP](../1-prise-en-main/se-connecter.md) · [2.8 The 360 Analysis](../2-produits/produit-analyse-360.md)
