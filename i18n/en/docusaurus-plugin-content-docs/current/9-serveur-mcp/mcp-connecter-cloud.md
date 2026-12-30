---
id: mcp-connecter-cloud
slug: /mcp-connecter-cloud
title: "9.3 Connecting Claude to FAP Cloud"
sidebar_label: "9.3 Connecting Claude to FAP Cloud"
sidebar_position: 3
guide_version: "8.2"
editions: [cloud]
---

With FAP Cloud, Claude connects to FAP through a remote connector. You have no key, no file and no installation to manage. This is the way to connect we recommend; FAP Cloud also offers a key, see [9.2 Remote access or key](./mcp-gerer-acces.md#acces-distant-ou-cle).

## Before you start {#avant-de-commencer}

You need:

- **a remote access in your name**, created by your FAP administrator (see [9.2 Managing MCP access](./mcp-gerer-acces.md#creer-acces-distant));
- **your FAP account**, the one you already use;
- **a Claude account**;
- **the address of the connector**: `https://mcp.flowanalyticspro.com/mcp`.

Then choose the part that matches your Claude plan:

| Your Claude plan | Where to start |
| --- | --- |
| Free, Pro or Max | [Adding your connector](#ajouter-connecteur) |
| Team or Enterprise | [Your organization’s connector](#connecteur-organisation) |

## Adding your connector (Free, Pro and Max) {#ajouter-connecteur}

1. In claude.ai, open [Customize › Connectors](https://claude.ai/customize/connectors).
2. Click **+ Add**.
3. Click **Add custom connector**.
4. In **Name**, enter `Flow Analytics Pro`.
5. In **MCP server URL**, enter `https://mcp.flowanalyticspro.com/mcp`.
6. Click **Continue**.
7. Leave **OAuth client** on **Use Claude’s published identity (Recommended)**. There is no ID or secret to enter.
8. Leave **Request headers** empty.
9. Click **Add**.

Then go to [Allowing Claude](#autoriser-claude).

On the Free plan, claude.ai accepts only one custom connector.

## Your organization’s connector (Team and Enterprise) {#connecteur-organisation}

An owner of the Claude organization adds the connector once for everyone. This gives access to no data: each member then signs in with their FAP account, and needs their own remote access.

**The owner of the Claude organization**

1. Open [Organization settings › Connectors](https://claude.ai/admin-settings/connectors).
2. Click **Add**.
3. Hover over **Custom**, then choose **Web**.
4. Enter the same settings as above, steps 4 to 8.
5. Click **Add**.

Optional: in the tool permissions, choose **Always allow** to avoid a confirmation at each call. The 15 FAP tools are read-only.

**Each member**

1. In claude.ai, open [Customize › Connectors](https://claude.ai/customize/connectors).
2. Find `Flow Analytics Pro` in the list.
3. Follow the steps of [Allowing Claude](#autoriser-claude).

## Allowing Claude {#autoriser-claude}

1. Next to `Flow Analytics Pro`, click **Connect**. A tab opens on FAP.
2. Sign in to FAP, if asked.
3. Check your access on the page “Claude wants to connect to Flow Analytics Pro”: its domains, its restrictions and its expiration date.
4. Click **Allow**.

If FAP says you have no remote access, ask your administrator for one, then click **Connect** again.

## Claude Desktop and mobile {#desktop-et-mobile}

The connector follows your Claude account. Once connected in claude.ai, it is available in Claude Desktop and in the iOS and Android apps, with nothing to install.

If Claude Desktop does not offer it:

1. Quit Claude Desktop completely (Cmd+Q on macOS).
2. Open it again.
3. In a conversation, click **+**, then **Connectors**.
4. Check that `Flow Analytics Pro` is enabled.

## Claude Code {#claude-code}

If you use Claude Code with your claude.ai subscription, type `/mcp` first: the connector may already be there, as `claude.ai Flow Analytics Pro`. If it is not:

1. In a terminal, add the server:

```bash
claude mcp add --transport http --scope user fap-remote https://mcp.flowanalyticspro.com/mcp
```

2. In Claude Code, type `/mcp`.
3. Choose `fap-remote`.
4. Choose **Authenticate**. The browser opens on FAP.
5. Sign in to FAP, if asked.
6. Click **Allow**.

`/mcp` then shows `fap-remote` connected, with 15 tools.

## Checking {#verifier}

1. Open a new conversation in Claude.
2. Ask: “Which FAP projects can you read?”

Claude lists the projects your access lets you see. If one is missing, ask your administrator to check the restrictions of your access.

## Disconnecting or renewing {#se-deconnecter}

**In claude.ai**

1. Open [Customize › Connectors](https://claude.ai/customize/connectors).
2. Open the **…** menu of `Flow Analytics Pro`.
3. Choose **Disconnect** to disconnect, or **Remove** to remove the connector.

**In Claude Code**

1. Type `/mcp`.
2. Choose `fap-remote`.
3. Choose **Clear authentication**.

**When your access expires**

Claude renews the connection on its own until the expiration date chosen by your administrator. After that date:

1. Ask your administrator for a new remote access.
2. Click **Connect** again.

## Good to know {#bon-a-savoir}

- If the FAP tools appear twice, another FAP connector or plugin is active. Keep only one per conversation.
- Claude’s screens change often. If a label has changed, see [Anthropic’s help on custom connectors](https://support.claude.com/en/articles/11175166-get-started-with-custom-connectors-using-remote-mcp).

## See also {#voir-aussi}

[9.1 Introducing the MCP server](./serveur-mcp.md) · [9.2 Managing MCP access](./mcp-gerer-acces.md) · [1.3 Logging in to FAP](../1-prise-en-main/se-connecter.md) · [9.6 Using FAP in Claude](./mcp-utiliser.md) · [9.7 Security and troubleshooting](./mcp-securite-depannage.md)
