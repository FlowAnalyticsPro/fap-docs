---
id: connecter-claude
slug: /connecter-claude
title: "8.6 Connecter Claude à FAP"
sidebar_label: "8.6 Connecter Claude à FAP"
sidebar_position: 6
guide_version: "8.1"
editions: [cloud, on-premise]
---

## À quoi sert cette fiche

Une fois connecté à FAP, Claude répond à vos questions sur vos équipes à partir de vos Métriques de flux et de vos Métriques DORA : « Quel est le temps de flux du projet Paiement sur les 3 derniers mois ? », « Quels tickets en cours sont anormalement vieux ? », « Fais l’Analyse 360 du projet E-commerce ». Claude n’a accès qu’aux données que votre accès autorise, et ne modifie rien dans FAP.

Il y a deux façons de connecter Claude :

- **avec un accès distant** (recommandé) : vous ajoutez FAP comme connecteur dans claude.ai et vous vous connectez avec votre compte FAP. Il n’y a rien à installer, et le connecteur sert aussi dans Claude Desktop, sur le mobile et dans Claude Code ;
- **avec une clé** : vous installez le plugin pour Claude Code ou l’extension pour Claude Desktop, et vous y saisissez votre clé.

## Avant de commencer

| Il vous faut | Accès distant | Clé |
| --- | --- | --- |
| L’accès MCP activé sur l’instance | Oui | Oui |
| Votre accès, créé par un administrateur FAP depuis la page Accès MCP | Un accès distant à votre nom | Une clé `fap_mcp_…`, qui vous est remise une seule fois |
| Une adresse | L’adresse du connecteur : `https://mcp.flowanalyticspro.com/mcp` pour l’édition Cloud | L’adresse de l’API FAP de votre instance |
| Un fichier | Aucun | Le plugin (`.zip`) ou l’extension (`.mcpb`), remis par votre administrateur |

En On-Premise, l’adresse du connecteur est en général `https://mcp.<domaine de votre entreprise>/mcp` : demandez-la à votre administrateur FAP. La création des accès est décrite dans la fiche [8.5 L’accès MCP](./acces-mcp.md).

## Avec un accès distant

### claude.ai : votre propre connecteur

Pour les offres Free, Pro et Max de Claude.

1. Ouvrez [claude.ai](https://claude.ai), puis **Customize › Connectors**.
2. Cliquez sur **+ Add**, puis sur **Add custom connector**.
3. **Name** : `Flow Analytics Pro`. **MCP server URL** : l’adresse du connecteur, par exemple `https://mcp.flowanalyticspro.com/mcp`. Cliquez sur **Continue**.
4. Laissez les réglages proposés : **OAuth client** sur **Use Claude’s published identity (Recommended)**, sans identifiant ni secret à saisir, et **Request headers** vide. Cliquez sur **Add**.
5. Cliquez sur **Connect** en face de `Flow Analytics Pro`. Un onglet s’ouvre sur FAP : connectez-vous comme d’habitude.
6. La page « Claude souhaite se connecter à Flow Analytics Pro » rappelle l’instance, votre accès distant, ses domaines, ses restrictions et sa date d’expiration. Cliquez sur **Autoriser**.

L’onglet se referme et le connecteur est connecté. Avec l’offre Free, claude.ai n’accepte qu’un seul connecteur personnalisé.

### claude.ai : le connecteur de votre organisation

Pour les offres Team et Enterprise de Claude. Le connecteur est ajouté une fois pour toute l’organisation, puis chaque membre se connecte avec son propre compte FAP. L’ajouter ne donne accès à personne : chaque personne a aussi besoin d’un accès distant FAP.

**Le propriétaire de l’organisation Claude** :

1. **Organization settings › Connectors**.
2. **Add**, survolez **Custom**, puis choisissez **Web**.
3. Mêmes réglages qu’aux étapes 3 et 4 ci-dessus, puis **Add**.
4. Facultatif : réglez les autorisations des outils sur **Always allow**. Les outils de FAP sont en lecture seule : vous évitez ainsi une confirmation à chaque appel.

**Chaque membre** : **Customize › Connectors**, puis **Connect** en face de `Flow Analytics Pro`, et suivez les étapes 5 et 6 ci-dessus.

### Claude Desktop et le mobile

Les connecteurs de claude.ai suivent votre compte Claude : une fois connecté, `Flow Analytics Pro` est disponible dans Claude Desktop et dans les applications iOS et Android, sans rien installer ni saisir.

Claude Desktop ne voit un nouveau connecteur qu’après un redémarrage : quittez-le complètement, puis rouvrez-le.

### Claude Code

Si vous vous connectez à Claude Code avec votre abonnement claude.ai, le connecteur de claude.ai peut apparaître tout seul dans la commande `/mcp`, sous le nom `claude.ai Flow Analytics Pro`. S’il n’y est pas, ajoutez-le :

```bash
claude mcp add --transport http --scope user fap-remote https://mcp.flowanalyticspro.com/mcp
```

(En On-Premise, remplacez l’adresse par celle de votre connecteur.) Dans Claude Code, tapez `/mcp`, choisissez `fap-remote`, puis **Authenticate**. Le navigateur s’ouvre sur FAP : connectez-vous, puis cliquez sur **Autoriser**.

## Avec une clé

### Claude Code : le plugin

Il vous faut Node.js 24 sur votre poste (`node --version` doit afficher `v24…`) et une version récente de Claude Code.

1. **Vérifiez le fichier** `flow-analytics-pro-<version>.zip` : son empreinte SHA-256 doit être celle affichée sur la page Accès MCP. Sur macOS, dans le Terminal : `shasum -a 256 flow-analytics-pro-<version>.zip`. Si elle diffère, ne l’installez pas et prévenez votre administrateur.
2. **Décompressez-le**, renommez le dossier obtenu en `fap-marketplace` et rangez-le dans vos Documents. Ne le supprimez pas : Claude Code le lit à chaque démarrage.
3. **Ajoutez la marketplace** de FAP, puis installez le plugin :

```bash
claude plugin marketplace add ~/Documents/fap-marketplace
```

```bash
claude plugin install flow-analytics-pro@fap
```

4. **Saisissez vos réglages** : lancez Claude Code, puis tapez `/plugin configure flow-analytics-pro@fap`. Renseignez **FAP API URL** (l’adresse de l’API de votre instance) et **FAP MCP key** (votre clé, collée dans la zone masquée).
5. Appliquez avec `/reload-plugins`, ou relancez Claude Code.

N’écrivez jamais votre clé dans une commande : elle resterait dans l’historique du terminal. Pour changer de clé, refaites simplement les étapes 4 et 5.

### Claude Desktop : l’extension

L’extension fonctionne sur macOS et Windows ; Claude Desktop fournit lui-même Node.js.

1. **Vérifiez le fichier** `flow-analytics-pro-<version>.mcpb` : son empreinte SHA-256 doit être celle affichée sur la page Accès MCP.
2. **Double-cliquez** sur le fichier. Claude Desktop ouvre la fiche de l’extension Flow Analytics Pro. Il signale que l’extension n’est pas vérifiée par Anthropic : c’est attendu, si l’empreinte est la bonne.
3. Cliquez sur **Installer**, puis confirmez.
4. Dans la fenêtre **Configurer Flow Analytics Pro**, renseignez **FAP API URL** et **FAP MCP key**, puis cliquez sur **Enregistrer**.
5. **Activez l’extension** : Claude Desktop l’installe désactivée. Ouvrez les réglages › Extensions › Flow Analytics Pro, puis cliquez sur l’interrupteur pour qu’il affiche Activé.

La clé est rangée dans le stockage sécurisé du système (Trousseau sur macOS, Gestionnaire d’identification sur Windows). Pour changer de clé, désinstallez l’extension puis réinstallez-la avec la nouvelle clé.

## Vérifier la connexion

Ouvrez une nouvelle conversation et demandez : « Quels projets FAP peux-tu lire ? ». Claude liste les projets auxquels votre accès donne droit. La première fois, Claude peut vous demander d’autoriser l’outil : choisissez Autoriser une fois ou Toujours autoriser.

Dans claude.ai et Claude Desktop, vérifiez au besoin que le connecteur est activé pour la conversation : bouton **+** en bas de la zone de saisie, puis **Connectors**. Dans Claude Code, la commande `/mcp` montre le serveur FAP connecté.

## Les analyses guidées {#analyses-guidees}

Vous pouvez poser vos questions librement : Claude choisit seul les données de FAP dont il a besoin. Pour des analyses plus structurées, FAP propose aussi cinq analyses guidées, qui enchaînent les bonnes données et les règles de lecture de FAP :

- **diagnostic du flux** : goulots, étapes qui ralentissent, tickets anormalement vieux ;
- **diagnostic DORA** : fréquence de déploiement, lead time, taux d’échec et temps de restauration ;
- **prévision** : date d’achèvement d’un lot de tickets, ou nombre de tickets terminés d’ici une date ;
- **revue Flow et DORA** : le flux de l’équipe et sa livraison logicielle, mis en regard ;
- **Analyse 360** : un bilan complet de l’équipe, noté sur plusieurs dimensions.

Elles existent sous deux formes :

- **les invites du connecteur**, disponibles partout : bouton **+**, puis **Connectors**, puis **Add from Flow Analytics Pro**, et choisissez par exemple « FAP 360 analysis » ;
- **les skills du plugin**, qui se déclenchent seules d’après votre demande (« Fais l’Analyse 360 du projet Paiement »). Elles sont installées avec le plugin dans Claude Code. Pour une organisation Claude Team ou Enterprise, le propriétaire peut les ajouter pour tous les membres : Organization settings › Plugins & skills, **+ Add**, **Upload a plugin**, avec le zip du plugin téléchargé depuis la page Accès MCP.

Les chiffres viennent de FAP et font foi ; Claude peut se tromper dans ses propres calculs et interprétations.

## Se déconnecter

- **claude.ai, Claude Desktop et mobile** : Customize › Connectors, menu **…** de `Flow Analytics Pro`, puis **Disconnect** (le connecteur reste, prêt pour une nouvelle connexion) ou **Remove**.
- **Claude Code** : `/mcp`, choisissez `fap-remote`, puis **Clear authentication**.
- **Plugin et extension** : désinstallez-les depuis Claude Code (`claude plugin uninstall flow-analytics-pro@fap`) ou depuis les réglages de Claude Desktop (Extensions › Flow Analytics Pro › Désinstaller).

Votre administrateur FAP peut aussi révoquer une connexion ou tout votre accès depuis la page Accès MCP.

## Messages courants

| Message ou constat | Ce qu’il faut faire |
| --- | --- |
| La page de FAP indique que vous n’avez pas d’accès distant | Demandez un accès distant à votre administrateur FAP, puis relancez la connexion. |
| « Your FAP connection has expired or was revoked… » | Reconnectez le connecteur (Connect). Si votre accès a expiré, demandez-en un nouveau. |
| « Invalid or expired API key… » | Votre clé a expiré, a été révoquée ou a été mal copiée : demandez une nouvelle clé et saisissez-la de nouveau. |
| « … does not give access to this data… » | Votre accès est limité à certains domaines ou projets. Demandez un accès plus large si besoin. |
| « MCP access is disabled for this FAP instance » | Demandez à votre administrateur FAP d’activer l’accès MCP. |
| « Too many requests to FAP… » | Plus de 120 appels par minute : attendez le délai indiqué. |
| claude.ai ne parvient pas à joindre le serveur | Vérifiez l’adresse du connecteur. En On-Premise, voyez avec votre administrateur. |
| Les outils de FAP apparaissent deux fois | Le plugin ou l’extension tourne à côté du connecteur : désactivez l’un des deux. |

## Bon à savoir

- **Un seul serveur FAP à la fois** dans un même logiciel : si vous utilisez le connecteur, désactivez le plugin ou l’extension, et inversement.
- **Expiration** : votre accès expire à la date choisie par votre administrateur, 90 jours par défaut. Entre-temps, Claude renouvelle seul sa connexion, sans vous la redemander.
- **Traçabilité** : chaque appel de Claude est enregistré dans le journal de FAP (date, logiciel, données consultées, résultat), consulté par les seuls administrateurs. Ni votre clé, ni le contenu des réponses, ni vos conversations n’y figurent.
- **Module Jira** : l’accès MCP n’est pas encore disponible dans le module Jira.
- Les écrans de Claude évoluent souvent. En cas de doute, la documentation d’Anthropic sur les [connecteurs personnalisés](https://support.claude.com/en/articles/11175166) fait foi.

## Voir aussi

[8.5 L’accès MCP](./acces-mcp.md) · [2.7 La prévision](../2-produits/produit-prevision.md) · [2.8 L’Analyse 360](../2-produits/produit-analyse-360.md)
