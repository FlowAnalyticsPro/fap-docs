---
id: mcp-securite-depannage
slug: /mcp-securite-depannage
title: "9.7 Security and troubleshooting"
sidebar_label: "9.7 Security and troubleshooting"
sidebar_position: 7
guide_version: "8.2"
---

This section covers what protects your data when Claude reads FAP, then the common error messages and how to fix them.

## What protects your data {#protection}

- **Read-only**: Claude cannot change anything, neither in FAP nor in Jira.
- **Your rights, no more**: Claude reads FAP with the rights of the connected person, within the limits chosen by the administrator.
- **An access that expires**: each access has an end date.
- **An immediate cut-off**: an administrator can revoke a key, a remote access or a connection at any time. Disabling MCP access for the instance cuts all access at once. See [9.2 Following and revoking](./mcp-gerer-acces.md#suivre-et-revoquer).

## What FAP records {#journal-audit}

| FAP records, for each call | FAP does not record |
| --- | --- |
| The date | The secret key |
| The tool called and the data consulted | The content of the answers |
| The result | Your conversations with Claude |
| The IP address and the client software | |

Only administrators consult this log. It is kept 365 days by default. See [9.2 Reading the audit log](./mcp-gerer-acces.md#journal).

## Protecting your key {#proteger-cle}

This part only concerns people who use a key.

- Keep the key in your password manager.
- Never write it in a file, a command, a ticket or a message.
- Do not take a screenshot or share your screen while you enter it.
- Do not publish the extension or the plugin: they are reserved for your organization.

**If the key is lost, or if in doubt**

1. Ask your administrator to revoke it.
2. Ask them for a new key.
3. Install the new key (see [9.4 Renewing your key](./mcp-connecter-jira.md#renouveler)).

## Error messages {#messages-erreur}

Look for the start of your message in the table for your situation.

### All editions {#erreurs-toutes}

| Message or symptom | Likely cause | What to do |
| --- | --- | --- |
| “MCP access is disabled for this FAP instance. …” | MCP access is disabled on the instance | Ask the administrator to [enable it](./mcp-gerer-acces.md#activer) |
| “… does not give access to this data: …” | Your access is limited to some domains (for example without DORA) or projects | This is normal if the limit is intended; otherwise, ask for a wider access |
| “Too many requests to FAP. Retry in … seconds.” | More than 120 calls per minute | Wait for the time shown |
| The FAP tools appear twice | Two connections to FAP are active together, for example the connector and the extension | Keep only one per conversation |

### FAP Cloud, with a remote access {#erreurs-cloud}

| Message or symptom | Likely cause | What to do |
| --- | --- | --- |
| The FAP page says you have no remote access | No active remote access in your name | Ask the administrator for one, then click **Connect** again |
| “Your FAP connection has expired or was revoked. …” | The connection was revoked, or the remote access expired or was revoked | Click **Connect** again; if the access expired, ask for a new one |
| Claude Desktop does not offer the connector | Claude Desktop was not restarted since the connector was added | Quit Claude Desktop completely, then open it again |

### Jira add-on, with a key {#erreurs-jira}

| Message or symptom | Likely cause | What to do |
| --- | --- | --- |
| “Invalid or expired API key. Contact your FAP administrator.” | The key expired (30 days), was revoked or was badly copied | Ask for a new key, then [reinstall it](./mcp-connecter-jira.md#renouveler) |
| “FAP_API_KEY is not a valid FAP MCP key …” | The key is incomplete, or pasted after the old one | Uninstall the extension, then [reinstall it](./mcp-connecter-jira.md#installer-extension) with the key alone |
| “MCP access is not available on this FAP server: …” | The API address is wrong | Check the address: `https://marketplace.wiveez.com/api` |
| “The FAP subscription or the add-on license of this instance is not active. …” | The add-on license is not active on the Jira site | See with the Jira administrator |
| Claude answers that the FAP server is not connected | The extension is disabled, or the conversation is not in the Claude Desktop chat | [Enable the extension](./mcp-connecter-jira.md#installer-extension), then ask in the Claude Desktop chat |
| Claude offers “Flow Analytics Pro (…)” connectors, but not the extension | You are in a Claude Code session in the cloud, which does not see the extensions of your computer | Open a chat conversation in Claude Desktop |

## See also {#voir-aussi}

[9.2 Managing MCP access](./mcp-gerer-acces.md) · [9.3 Connecting Claude to FAP Cloud](./mcp-connecter-cloud.md) · [9.4 Connecting Claude to the Jira add-on](./mcp-connecter-jira.md) · [9.6 Using FAP in Claude](./mcp-utiliser.md)
