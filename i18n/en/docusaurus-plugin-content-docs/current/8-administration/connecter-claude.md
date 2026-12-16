---
id: connecter-claude
slug: /connecter-claude
title: "8.6 Connect Claude to FAP"
sidebar_label: "8.6 Connect Claude to FAP"
sidebar_position: 6
guide_version: "8.1"
editions: [cloud, on-premise]
---

## What this section is for

Once connected to FAP, Claude answers your questions about your teams from your Flow Metrics and DORA Metrics: “What is the flow time of the Payment project over the last 3 months?”, “Which work-in-progress tickets are abnormally old?”, “Run the 360 Analysis of the E-commerce project”. Claude only has access to the data your access allows, and changes nothing in FAP.

There are two ways to connect Claude:

- **with a remote access** (recommended): you add FAP as a connector in claude.ai and sign in with your FAP account. There is nothing to install, and the connector also works in Claude Desktop, on mobile and in Claude Code;
- **with a key**: you install the plugin for Claude Code or the extension for Claude Desktop, and enter your key in it.

## Before you start

| What you need | Remote access | Key |
| --- | --- | --- |
| MCP access enabled on the instance | Yes | Yes |
| Your access, created by a FAP administrator from the MCP access page | A remote access in your name | A `fap_mcp_…` key, given to you only once |
| An address | The connector address: `https://mcp.flowanalyticspro.com/mcp` for the Cloud edition | The address of the FAP API of your instance |
| A file | None | The plugin (`.zip`) or the extension (`.mcpb`), given by your administrator |

On-Premise, the connector address is usually `https://mcp.<your company's domain>/mcp`: ask your FAP administrator for it. Creating accesses is described in section [8.5 MCP access](./acces-mcp.md).

## With a remote access

### claude.ai: your own connector

For the Free, Pro and Max Claude plans.

1. Open [claude.ai](https://claude.ai), then **Customize › Connectors**.
2. Click **+ Add**, then **Add custom connector**.
3. **Name**: `Flow Analytics Pro`. **MCP server URL**: the connector address, for example `https://mcp.flowanalyticspro.com/mcp`. Click **Continue**.
4. Keep the proposed settings: **OAuth client** on **Use Claude’s published identity (Recommended)**, with no ID or secret to enter, and **Request headers** empty. Click **Add**.
5. Click **Connect** next to `Flow Analytics Pro`. A tab opens on FAP: sign in as usual.
6. The “Claude wants to connect to Flow Analytics Pro” page shows the instance, your remote access, its domains, its restrictions and its expiry date. Click **Allow**.

The tab closes and the connector is connected. With the Free plan, claude.ai accepts only one custom connector.

### claude.ai: your organization’s connector

For the Team and Enterprise Claude plans. The connector is added once for the whole organization, then each member connects with their own FAP account. Adding it gives access to no one: each person also needs a FAP remote access.

**The owner of the Claude organization**:

1. **Organization settings › Connectors**.
2. **Add**, hover over **Custom**, then choose **Web**.
3. Same settings as in steps 3 and 4 above, then **Add**.
4. Optional: set the tool permissions to **Always allow**. The FAP tools are read-only: this avoids a confirmation at every call.

**Each member**: **Customize › Connectors**, then **Connect** next to `Flow Analytics Pro`, and follow steps 5 and 6 above.

### Claude Desktop and mobile

claude.ai connectors follow your Claude account: once connected, `Flow Analytics Pro` is available in Claude Desktop and in the iOS and Android apps, with nothing to install or enter.

Claude Desktop only sees a new connector after a restart: quit it completely, then open it again.

### Claude Code

If you sign in to Claude Code with your claude.ai subscription, the claude.ai connector may appear on its own in the `/mcp` command, as `claude.ai Flow Analytics Pro`. If it is not there, add it:

```bash
claude mcp add --transport http --scope user fap-remote https://mcp.flowanalyticspro.com/mcp
```

(On-Premise, replace the address with that of your connector.) In Claude Code, type `/mcp`, choose `fap-remote`, then **Authenticate**. The browser opens on FAP: sign in, then click **Allow**.

## With a key

### Claude Code: the plugin

You need Node.js 24 on your computer (`node --version` must show `v24…`) and a recent version of Claude Code.

1. **Check the file** `flow-analytics-pro-<version>.zip`: its SHA-256 fingerprint must be the one shown on the MCP access page. On macOS, in the Terminal: `shasum -a 256 flow-analytics-pro-<version>.zip`. If it differs, do not install it and tell your administrator.
2. **Unzip it**, rename the folder you get to `fap-marketplace` and store it in your Documents. Do not delete it: Claude Code reads it at each start.
3. **Add the FAP marketplace**, then install the plugin:

```bash
claude plugin marketplace add ~/Documents/fap-marketplace
```

```bash
claude plugin install flow-analytics-pro@fap
```

4. **Enter your settings**: start Claude Code, then type `/plugin configure flow-analytics-pro@fap`. Fill in **FAP API URL** (the address of your instance’s API) and **FAP MCP key** (your key, pasted in the masked field).
5. Apply with `/reload-plugins`, or restart Claude Code.

Never write your key in a command: it would stay in the terminal history. To change your key, simply repeat steps 4 and 5.

### Claude Desktop: the extension

The extension works on macOS and Windows; Claude Desktop provides Node.js itself.

1. **Check the file** `flow-analytics-pro-<version>.mcpb`: its SHA-256 fingerprint must be the one shown on the MCP access page.
2. **Double-click** the file. Claude Desktop opens the page of the Flow Analytics Pro extension. It warns that the extension is not verified by Anthropic: this is expected, if the fingerprint is right.
3. Click **Install**, then confirm.
4. In the **Configure Flow Analytics Pro** window, fill in **FAP API URL** and **FAP MCP key**, then click **Save**.
5. **Enable the extension**: Claude Desktop installs it disabled. Open the settings › Extensions › Flow Analytics Pro, then click the switch so that it shows Enabled.

The key is stored in the system’s secure storage (Keychain on macOS, Credential Manager on Windows). To change your key, uninstall the extension, then install it again with the new key.

## Check the connection

Open a new conversation and ask: “Which FAP projects can you read?”. Claude lists the projects your access gives you. The first time, Claude may ask you to allow the tool: choose Allow once or Always allow.

In claude.ai and Claude Desktop, check if needed that the connector is enabled for the conversation: **+** button at the bottom of the input area, then **Connectors**. In Claude Code, the `/mcp` command shows the FAP server connected.

## The guided analyses {#analyses-guidees}

You can ask your questions freely: Claude chooses on its own the FAP data it needs. For more structured analyses, FAP also offers five guided analyses, which chain the right data and the FAP reading rules:

- **flow diagnostic**: bottlenecks, slow steps, abnormally old tickets;
- **DORA diagnostic**: deployment frequency, lead time, change failure rate and time to restore;
- **forecast**: completion date of a batch of tickets, or number of tickets done by a date;
- **Flow and DORA review**: the flow of the team and its software delivery, side by side;
- **360 Analysis**: a complete review of the team, scored on several dimensions.

They come in two forms:

- **the connector’s prompts**, available everywhere: **+** button, then **Connectors**, then **Add from Flow Analytics Pro**, and choose for example “FAP 360 analysis”;
- **the plugin’s skills**, which start on their own from your request (“Run the 360 Analysis of the Payment project”). They are installed with the plugin in Claude Code. For a Claude Team or Enterprise organization, the owner can add them for all members: Organization settings › Plugins & skills, **+ Add**, **Upload a plugin**, with the plugin zip downloaded from the MCP access page.

The figures come from FAP and are authoritative; Claude can make mistakes in its own calculations and interpretations.

## Disconnect

- **claude.ai, Claude Desktop and mobile**: Customize › Connectors, **…** menu of `Flow Analytics Pro`, then **Disconnect** (the connector stays, ready for a new connection) or **Remove**.
- **Claude Code**: `/mcp`, choose `fap-remote`, then **Clear authentication**.
- **Plugin and extension**: uninstall them from Claude Code (`claude plugin uninstall flow-analytics-pro@fap`) or from the Claude Desktop settings (Extensions › Flow Analytics Pro › Uninstall).

Your FAP administrator can also revoke a connection or your whole access from the MCP access page.

## Common messages

| Message or symptom | What to do |
| --- | --- |
| The FAP page says you have no remote access | Ask your FAP administrator for a remote access, then connect again. |
| “Your FAP connection has expired or was revoked…” | Reconnect the connector (Connect). If your access has expired, ask for a new one. |
| “Invalid or expired API key…” | Your key has expired, was revoked or was badly copied: ask for a new key and enter it again. |
| “… does not give access to this data…” | Your access is limited to some domains or projects. Ask for a wider access if needed. |
| “MCP access is disabled for this FAP instance” | Ask your FAP administrator to enable MCP access. |
| “Too many requests to FAP…” | More than 120 calls per minute: wait for the time shown. |
| claude.ai cannot reach the server | Check the connector address. On-Premise, see your administrator. |
| The FAP tools appear twice | The plugin or the extension runs next to the connector: disable one of them. |

## Good to know

- **Only one FAP server at a time** in the same software: if you use the connector, disable the plugin or the extension, and the other way round.
- **Expiration**: your access expires on the date chosen by your administrator, 90 days by default. Until then, Claude renews its connection on its own, without asking you again.
- **Traceability**: every call from Claude is recorded in the FAP audit log (date, software, data consulted, result), consulted by the administrators only. Neither your key, nor the content of the answers, nor your conversations are in it.
- **Jira add-on**: MCP access is not available in the Jira add-on yet.
- Claude’s screens change often. If in doubt, Anthropic’s documentation on [custom connectors](https://support.claude.com/en/articles/11175166) is authoritative.

## See also

[8.5 MCP access](./acces-mcp.md) · [2.7 The forecast](../2-produits/produit-prevision.md) · [2.8 The 360 Analysis](../2-produits/produit-analyse-360.md)
