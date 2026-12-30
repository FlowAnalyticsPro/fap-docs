---
id: mcp-connecter-jira
slug: /mcp-connecter-jira
title: "9.4 Connecting Claude to the Jira add-on"
sidebar_label: "9.4 Connecting Claude to the Jira add-on"
sidebar_position: 4
guide_version: "8.2"
editions: [jira]
---

In the Jira Cloud add-on, Claude connects to FAP with an MCP key in your name. You install an extension in Claude Desktop, or a plugin in Claude Code.

## Before you start {#avant-de-commencer}

Your administrator gives you:

- **your MCP key** (see [9.2 Creating a key](./mcp-gerer-acces.md#creer-cle));
- **the file to install** and its **SHA-256 fingerprint** (see [9.2 Downloading the plugin or the extension](./mcp-gerer-acces.md#telecharger)).

The API address is the same for every Jira site: `https://marketplace.wiveez.com/api`. It is not the address of your `….atlassian.net` site.

| You use | File to install | Where to go |
| --- | --- | --- |
| Claude Desktop, on macOS or Windows | `flow-analytics-pro-<version>.mcpb` | [Installing the extension](#installer-extension) |
| Claude Code | `flow-analytics-pro-<version>.zip` | [Installing the plugin](#claude-code) |

## Checking the file you received {#verifier-fichier}

**On macOS**

1. Open the Terminal.
2. Type `shasum -a 256`, followed by a space.
3. Drag the file from the Finder onto the Terminal window.
4. Press Enter.

**On Windows**

1. Open PowerShell in the folder of the file.
2. Type the following command, with the exact name of the file:

```powershell
Get-FileHash .\flow-analytics-pro-<version>.mcpb -Algorithm SHA256
```

The value shown must be exactly the fingerprint given by your administrator. If it differs, do not install the file and tell them.

## Installing the extension in Claude Desktop {#installer-extension}

1. Double-click the `.mcpb` file. Claude Desktop opens the “Flow Analytics Pro” page.
2. Click **Install**.
3. Click **Install** again to confirm.
4. In **FAP API URL**, enter `https://marketplace.wiveez.com/api`.
5. In **FAP MCP key**, paste your key. It shows as dots.
6. Click **Save**.
7. Open the Claude Desktop settings (Cmd+, on macOS).
8. Open **Extensions**, then **Flow Analytics Pro**.
9. Turn the switch to **Enabled**: the extension is installed disabled.

The warning about an unverified developer is expected: the extension is not signed. This is why you check the fingerprint before installing.

## Checking the connection {#verifier}

1. Open a chat conversation in Claude Desktop.
2. Ask: “List my FAP projects.”
3. The first time, choose **Allow once** or **Always allow**.

Claude lists the projects your key lets you see.

If another Flow Analytics Pro connector is active, disable it first for this conversation: **+** button, then **Connectors**.

The extension works neither on claude.ai in the browser, nor in a Claude Code session in the cloud.

## Installing the plugin in Claude Code {#claude-code}

The plugin needs **Node.js 24**: `node --version` must show `v24.…`.

1. Check the fingerprint of the `.zip` file, as [above](#verifier-fichier).
2. Unzip the file.
3. Rename the folder you get to `fap-marketplace`.
4. Keep it in your Documents, and do not delete it: Claude Code reads it at each start.
5. In a terminal, add the folder:

```bash
claude plugin marketplace add ~/Documents/fap-marketplace
```

6. Install the plugin:

```bash
claude plugin install flow-analytics-pro@fap
```

7. Start Claude Code with the `claude` command.
8. Type `/plugin configure flow-analytics-pro@fap`.
9. In **FAP API URL**, enter `https://marketplace.wiveez.com/api`.
10. In **FAP MCP key**, paste your key in the masked field.
11. Type `/reload-plugins`.
12. Type `/mcp`: the `fap` server must be connected, with 15 tools.

## Renewing your key {#renouveler}

In the Jira add-on, a key lasts 30 days. Ask your administrator for the new one before the expiration date.

**In Claude Desktop**

1. Open the settings, then **Extensions** and **Flow Analytics Pro**.
2. Click **Uninstall**.
3. [Reinstall the extension](#installer-extension) with the new key.

Do not paste the new key in the page of the extension already installed: it would be added to the old one, and FAP would refuse it.

**In Claude Code**

1. Type `/plugin configure flow-analytics-pro@fap`.
2. Enter the new key.
3. Type `/reload-plugins`.

## Good to know {#bon-a-savoir}

- Your key is a secret. Keep it in your password manager, never in a file, a command, a ticket or a message.
- Do not take a screenshot or share your screen while you enter it.
- If you lose it, or if in doubt, ask your administrator to revoke it and create a new one.
- If you receive a folder that contains `INSTALL.md`, it is not the extension: it is the plugin for Claude Code, which some browsers unzip when it arrives.

## See also {#voir-aussi}

[9.1 Introducing the MCP server](./serveur-mcp.md) · [9.2 Managing MCP access](./mcp-gerer-acces.md) · [9.6 Using FAP in Claude](./mcp-utiliser.md) · [9.7 Security and troubleshooting](./mcp-securite-depannage.md)
