---
id: mcp-connecter-jira
slug: /mcp-connecter-jira
title: "9.4 Connecter Claude à l’add-on Jira"
sidebar_label: "9.4 Connecter Claude à l’add-on Jira"
sidebar_position: 4
guide_version: "8.2"
editions: [jira]
---

Dans l’add-on Jira Cloud (Module Jira), Claude se connecte à FAP avec une clé MCP à votre nom. Vous installez une extension dans Claude Desktop, ou un plugin dans Claude Code.

## Avant de commencer {#avant-de-commencer}

Votre administrateur vous remet :

- **votre clé MCP** (voir [9.2 Créer une clé](./mcp-gerer-acces.md#creer-cle)) ;
- **le fichier à installer** et son **empreinte SHA-256** (voir [9.2 Télécharger le plugin ou l’extension](./mcp-gerer-acces.md#telecharger)).

L’adresse de l’API est la même pour tous les sites Jira : `https://marketplace.wiveez.com/api`. Ce n’est pas l’adresse de votre site `….atlassian.net`.

| Vous utilisez | Fichier à installer | Où aller |
| --- | --- | --- |
| Claude Desktop, sur macOS ou Windows | `flow-analytics-pro-<version>.mcpb` | [Installer l’extension](#installer-extension) |
| Claude Code | `flow-analytics-pro-<version>.zip` | [Installer le plugin](#claude-code) |

## Vérifier le fichier reçu {#verifier-fichier}

**Sur macOS**

1. Ouvrez le Terminal.
2. Tapez `shasum -a 256`, suivi d’un espace.
3. Faites glisser le fichier du Finder sur la fenêtre du Terminal.
4. Appuyez sur Entrée.

**Sur Windows**

1. Ouvrez PowerShell dans le dossier du fichier.
2. Tapez la commande suivante, avec le nom exact du fichier :

```powershell
Get-FileHash .\flow-analytics-pro-<version>.mcpb -Algorithm SHA256
```

La valeur affichée doit être exactement l’empreinte donnée par votre administrateur. Si elle diffère, n’installez pas le fichier et prévenez-le.

## Installer l’extension dans Claude Desktop {#installer-extension}

1. Double-cliquez sur le fichier `.mcpb`. Claude Desktop ouvre la fiche « Flow Analytics Pro ».
2. Cliquez sur **Installer**.
3. Cliquez de nouveau sur **Installer** pour confirmer.
4. Dans **FAP API URL**, saisissez `https://marketplace.wiveez.com/api`.
5. Dans **FAP MCP key**, collez votre clé. Elle s’affiche en points.
6. Cliquez sur **Enregistrer**.
7. Ouvrez les réglages de Claude Desktop (Cmd+, sur macOS).
8. Ouvrez **Extensions**, puis **Flow Analytics Pro**.
9. Mettez l’interrupteur sur **Activé** : l’extension est installée désactivée.

L’avertissement sur le développeur non vérifié est attendu : l’extension n’est pas signée. C’est pourquoi vous vérifiez l’empreinte avant d’installer.

## Vérifier la connexion {#verifier}

1. Ouvrez une conversation de chat dans Claude Desktop.
2. Demandez : « Liste mes projets FAP. »
3. La première fois, choisissez **Autoriser une fois** ou **Toujours autoriser**.

Claude liste les projets que votre clé permet de voir.

Si un autre connecteur Flow Analytics Pro est actif, désactivez-le d’abord pour cette conversation : bouton **+**, puis **Connecteurs**.

L’extension ne fonctionne ni sur claude.ai dans le navigateur, ni dans une session Claude Code dans le cloud.

## Installer le plugin dans Claude Code {#claude-code}

Le plugin demande **Node.js 24** : `node --version` doit afficher `v24.…`.

1. Vérifiez l’empreinte du fichier `.zip`, comme [ci-dessus](#verifier-fichier).
2. Décompressez le fichier.
3. Renommez le dossier obtenu en `fap-marketplace`.
4. Rangez-le dans vos Documents, et ne le supprimez pas : Claude Code le lit à chaque démarrage.
5. Dans un terminal, ajoutez le dossier :

```bash
claude plugin marketplace add ~/Documents/fap-marketplace
```

6. Installez le plugin :

```bash
claude plugin install flow-analytics-pro@fap
```

7. Lancez Claude Code avec la commande `claude`.
8. Tapez `/plugin configure flow-analytics-pro@fap`.
9. Dans **FAP API URL**, saisissez `https://marketplace.wiveez.com/api`.
10. Dans **FAP MCP key**, collez votre clé dans la zone masquée.
11. Tapez `/reload-plugins`.
12. Tapez `/mcp` : le serveur `fap` doit être connecté, avec 15 outils.

## Renouveler votre clé {#renouveler}

Dans l’add-on Jira, une clé dure 30 jours. Demandez la nouvelle à votre administrateur avant la date d’expiration.

**Dans Claude Desktop**

1. Ouvrez les réglages, puis **Extensions** et **Flow Analytics Pro**.
2. Cliquez sur **Désinstaller**.
3. [Réinstallez l’extension](#installer-extension) avec la nouvelle clé.

Ne collez pas la nouvelle clé dans la fiche de l’extension déjà installée : elle s’ajouterait à l’ancienne, et FAP la refuserait.

**Dans Claude Code**

1. Tapez `/plugin configure flow-analytics-pro@fap`.
2. Saisissez la nouvelle clé.
3. Tapez `/reload-plugins`.

## Bon à savoir {#bon-a-savoir}

- Votre clé est un secret. Gardez-la dans votre gestionnaire de mots de passe, jamais dans un fichier, une commande, un ticket ou un message.
- Ne faites ni capture ni partage d’écran pendant que vous la saisissez.
- Si vous la perdez, ou en cas de doute, demandez à votre administrateur de la révoquer et d’en créer une nouvelle.
- Si vous recevez un dossier qui contient `INSTALL.md`, ce n’est pas l’extension : c’est le plugin pour Claude Code, que certains navigateurs décompressent à son arrivée.

## Voir aussi {#voir-aussi}

[9.1 Présentation du serveur MCP](./serveur-mcp.md) · [9.2 Gérer les accès MCP](./mcp-gerer-acces.md) · [9.6 Utiliser FAP dans Claude](./mcp-utiliser.md) · [9.7 Sécurité et dépannage](./mcp-securite-depannage.md)
