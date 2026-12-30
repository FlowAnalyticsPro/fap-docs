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
| Cloud | Instance settings › MCP access | The Admin and SuperAdmin roles |
| Jira add-on | Settings icon, at the bottom of the sidebar › MCP access | People with the “Administer Jira” global permission |

For the On-Premise edition, section 9.5 is on its way.

## Enabling MCP access {#activer}

1. Open the MCP access page.
2. Turn on the switch at the top of the page.

The switch applies to the whole instance. Turning it off cuts all access at once.

## Remote access or key {#acces-distant-ou-cle}

Your edition decides which type of access you create. In both cases, the access carries the rights of the person who uses it, never yours.

| | Remote access | Key |
| --- | --- | --- |
| Edition | Cloud | Jira add-on |
| What you hand over | Nothing: the person signs in with their FAP account | A secret key, and the file to install |
| Duration | 90 days by default, from 1 to 365 days | 30 days, imposed |
| The person then reads | [9.3 Connecting Claude to FAP Cloud](./mcp-connecter-cloud.md) | 9.4 Connecting Claude to the Jira add-on (coming soon) |

## Creating a remote access (Cloud) {#creer-acces-distant}

1. On the MCP access page, click **Create a remote access**.
2. Fill in the fields, using the table below.
3. Confirm.
4. Tell the person they can connect Claude.

| Field | What you enter |
| --- | --- |
| Name | A name that lets you recognize the access, for example “Claude — Marie” |
| Beneficiary | The person who will use the access. They must be a member of the instance. |
| Expiration | 90 days by default, from 1 to 365 days |
| Domains | Flow Metrics, DORA Metrics, or both |
| Restrictions (optional) | The projects, programs or DORA views to limit the access to |

No secret is shown: there is nothing to copy or hand over.

A person has at most one active remote access per instance. It is enough for several applications, for example claude.ai and Claude Code: each one appears as a connection under their access.

## Creating a key (Jira add-on) {#creer-cle}

1. On the MCP access page, open the **Keys** tab.
2. Click **Create a key**.
3. Fill in the fields, using the table below.
4. Click **Create the key**.
5. Copy the key right away: it is shown only once.
6. Hand it over to the person through a secure channel, for example a shared password manager. Never through a ticket or a public channel.

| Field | What you enter |
| --- | --- |
| Name | Put the person’s name in it, for example “Claude Desktop — Marie”. The list of keys shows the beneficiary by their Atlassian account ID, not by their name. |
| Beneficiary | Type the start of the person’s name, then choose them in the list. The e-mail address is not offered. |
| Expiration | 30 days, imposed |
| Domains | Flow Metrics, DORA Metrics, or both |
| Restrictions (optional) | The projects, programs or DORA views to limit the key to |

If the **Copy** button does not work in Jira, the key is already selected: copy it with Cmd+C, or Ctrl+C on Windows.

Without restriction, a key opens the FAP projects whose Jira project or board the person can see, plus the programs and DORA views of the instance.

The person also needs the file to install:

1. Open the **Download the plugin** tab.
2. Download the file of the **Extension for Claude Desktop** line.
3. Note its SHA-256 fingerprint, shown on the same line.
4. Hand the file and the fingerprint over to the person, through an internal channel.

These files are reserved for your organization: do not publish them.

## Following and revoking {#suivre-et-revoquer}

At any time, from the narrowest to the widest, you can cut:

- **a connection**: a single application, under a person’s remote access;
- **a remote access or a key**: the person’s whole access;
- **the MCP access of the instance**: every access, with the switch at the top of the page.

Revoke a key as soon as it is lost or in doubt, then create a new one.

Keep an eye on the expiration dates too. For keys, they are in the “Expires on” column: create the new key before that date, then revoke the old one once the new one is in place.

## Reading the audit log {#journal}

FAP records each call made by Claude: the date, the tool called, the data consulted, the result, the IP address and the client software. Only administrators consult this log, on the MCP access page. It is kept 365 days by default.

FAP records neither the secret key, nor the content of the answers, nor the conversations with Claude.

## Good to know {#bon-a-savoir}

- Give each person their own access: the log and the rights stay accurate.
- Limit the domains and projects to what the person needs.
- Tell the person that their calls are recorded.

## See also {#voir-aussi}

[9.1 Introducing the MCP server](./serveur-mcp.md) · [9.3 Connecting Claude to FAP Cloud](./mcp-connecter-cloud.md) · [1.3 Logging in to FAP](../1-prise-en-main/se-connecter.md)
