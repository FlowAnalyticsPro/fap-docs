---
id: mcp-gerer-acces
slug: /mcp-gerer-acces
title: "9.2 Managing MCP access"
sidebar_label: "9.2 Managing MCP access"
sidebar_position: 2
guide_version: "8.2"
---

This section is for the administrator. To connect Claude with an access that already exists, see [9.3 Connecting Claude to FAP Cloud](./mcp-connecter-cloud.md).

## What this screen is for {#a-quoi-sert-cet-ecran}

The MCP access page decides who can query FAP from Claude. There you enable access for the whole instance, create one access per person, follow its use and revoke it if needed.

## How to get there {#comment-y-acceder}

| Edition | Path | Who can open it |
| --- | --- | --- |
| Cloud | Settings icon, at the bottom of the menu › MCP access tab | The Admin and SuperAdmin roles |
| Jira add-on | Settings icon, at the bottom of the menu › MCP access tab | People with the “Administer Jira” global permission |

For the On-Premise edition, section 9.5 is on its way.

The page has three tabs: the keys, the audit log and the plugin download. The **Keys** tab holds both the keys and the remote accesses.

## Enabling MCP access {#activer}

1. Open the MCP access page.
2. Click the switch at the top of the page.
3. Confirm in the window that opens.

The switch applies to the whole instance. As long as MCP access is disabled, both creation buttons are greyed out.

To disable it, click the switch again, then confirm. Every access stops working at once. They are not revoked: they work again if you enable MCP access again.

## Remote access or key {#acces-distant-ou-cle}

In both cases, the access is personal: it carries the rights of the person who uses it, never yours.

| | Remote access | Key |
| --- | --- | --- |
| Editions | Cloud | Cloud and Jira add-on |
| Used to | Connect claude.ai, Claude Desktop or Claude Code, with nothing to install | Use the extension for Claude Desktop or the plugin for Claude Code |
| What you hand over | Nothing: the person signs in with their FAP account | The secret key and the file to install |
| Duration | 90 days proposed, from 1 to 365 days | Cloud: 90 days proposed, from 1 to 365 days. Jira add-on: 30 days, imposed |
| Number | Only one active remote access per person and per instance | — |

**In Cloud, prefer the remote access**: there is no secret to hand over and no file to install.

## Creating a remote access (Cloud) {#creer-acces-distant}

1. In the **Keys** tab, click **Create a remote access**.
2. In **Name**, enter a name that lets you recognize the access, for example “Claude — Marie”.
3. In **Beneficiary**, type the person’s name.
4. Choose the person in the list of the instance members.
5. Check the **Expiration**, in days: 90 by default, from 1 to 365.
6. Tick the **Domains** to open: Flow Metrics, DORA Metrics, or both.
7. If needed, limit the access: see [Restricting an access](#restreindre).
8. Confirm the creation.
9. Tell the person they can connect Claude, with section [9.3](./mcp-connecter-cloud.md).

When the window opens, only the Flow Metrics domain is ticked. Remember to tick DORA Metrics if the person needs them.

No key is shown: there is nothing to copy or hand over.

A single remote access is enough for several applications, for example claude.ai and Claude Code: each one appears under the access, among its connections.

## Restricting an access {#restreindre}

Restrictions are optional. They are set the same way for a remote access and for a key, when you create it.

1. Tick the box that limits the key to some resources. The list of resources appears.
2. Tick the projects and programs to open.

Only the resources the beneficiary already has access to are accepted. A restriction therefore never gives an extra right.

## Creating a key {#creer-cle}

1. In the **Keys** tab, click **Create a key**.
2. In **Name**, enter a name that lets you recognize the key, for example “Claude Desktop — Marie”.
3. In **Beneficiary**, type the person’s name.
4. Choose the person in the list.
5. Check the **Expiration**.
6. Tick the **Domains** to open.
7. If needed, limit the key: see [Restricting an access](#restreindre).
8. Click **Create the key**.
9. Copy the key right away: it is shown only once.
10. Hand it over to the person through a secure channel, for example a shared password manager. Never through a ticket or a public channel.

In the Jira add-on, the person then follows section [9.4 Connecting Claude to the Jira add-on](./mcp-connecter-jira.md).

**In the Jira add-on**, there are three differences:

- the expiration is 30 days, imposed;
- you look for the beneficiary among the Jira users, and the list of keys shows them by their Atlassian account ID. So put their name in the name of the key;
- if the **Copy** button does not work, the key is already selected: copy it with Cmd+C, or Ctrl+C on Windows.

Without restriction, a key of the Jira add-on opens the FAP projects whose Jira project or board the person can see, plus the programs and DORA views of the instance.

## Downloading the plugin or the extension {#telecharger}

These files are only used with a key.

1. Open the **Download the plugin** tab.
2. Find the line of the file you want: the plugin for Claude Code or the **Extension for Claude Desktop**.
3. Click the download button.
4. Note the SHA-256 fingerprint shown on the same line: it lets the person check that the file was not modified.
5. Hand the file and the fingerprint over to the person, through an internal channel.

The tab shows the available version. It also reports the beneficiaries who used an older version in their last call: give them the new one.

These files are reserved for your organization: do not publish them.

## Following and revoking {#suivre-et-revoquer}

In the Keys tab, each line shows the type (key or remote access), the status, the beneficiary, the domains, the restrictions, the creation and expiration dates, and the last use. Under a remote access, you see the applications that are connected.

| You want to cut | What you do | Effect |
| --- | --- | --- |
| A single application | Revoke the connection, on its line | The other connections stay active. The person can connect again. |
| A person’s whole access | Revoke the access, on its line | The access and all its connections stop. This cannot be undone. |
| The whole instance | Use the switch, at the top of the page | Every access stops, until you enable MCP access again. |

FAP asks you to confirm. After a revocation, Claude can no longer read data from its next call.

Revoke a key as soon as it is lost or in doubt, then create a new one.

Keep an eye on the **Expires on** column. To replace a key, create the new one before that date, then revoke the old one once the new one is in place. As a person has only one remote access, revoke the old one first if it is still active, then create the new one: the person will have to click **Connect** again in Claude.

## Reading the audit log {#journal}

The audit log records the calls made by Claude, the connections allowed and the administration actions, such as enabling MCP access.

- **Filter**: by person, key or remote access, client tool, tool or action, resource type, result or period.
- **Read a line**: the date, the category, the result, the person, the tool called, the resources consulted and the client software.
- **Keep a copy**: export the log as CSV. FAP downloads the file `mcp-audit.csv`.

Only administrators consult the log. It is kept 365 days by default and also holds the IP address of each call.

FAP records neither the secret key, nor the content of the answers, nor the conversations with Claude.

## Good to know {#bon-a-savoir}

- Give each person their own access: the log and the rights stay accurate.
- Limit the domains and projects to what the person needs.
- Tell the person that their calls are recorded.

## See also {#voir-aussi}

[9.1 Introducing the MCP server](./serveur-mcp.md) · [9.3 Connecting Claude to FAP Cloud](./mcp-connecter-cloud.md) · [9.4 Connecting Claude to the Jira add-on](./mcp-connecter-jira.md) · [1.3 Logging in to FAP](../1-prise-en-main/se-connecter.md) · [9.7 Security and troubleshooting](./mcp-securite-depannage.md)
