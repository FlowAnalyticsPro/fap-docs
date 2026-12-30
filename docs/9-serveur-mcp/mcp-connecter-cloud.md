---
id: mcp-connecter-cloud
slug: /mcp-connecter-cloud
title: "9.3 Connecter Claude à FAP Cloud"
sidebar_label: "9.3 Connecter Claude à FAP Cloud"
sidebar_position: 3
guide_version: "8.2"
editions: [cloud]
---

Avec FAP Cloud, Claude se connecte à FAP par un connecteur distant. Vous n’avez ni clé, ni fichier, ni installation à gérer. C’est la façon de se connecter que nous conseillons ; FAP Cloud propose aussi une clé, voir [9.2 Accès distant ou clé](./mcp-gerer-acces.md#acces-distant-ou-cle).

## Avant de commencer {#avant-de-commencer}

Il vous faut :

- **un accès distant à votre nom**, créé par votre administrateur FAP (voir [9.2 Gérer les accès MCP](./mcp-gerer-acces.md#creer-acces-distant)) ;
- **votre compte FAP**, celui que vous utilisez déjà ;
- **un compte Claude** ;
- **l’adresse du connecteur** : `https://mcp.flowanalyticspro.com/mcp`.

Choisissez ensuite la section qui correspond à votre offre Claude :

| Votre offre Claude | Par où commencer |
| --- | --- |
| Free, Pro ou Max | [Ajouter votre connecteur](#ajouter-connecteur) |
| Team ou Enterprise | [Le connecteur de votre organisation](#connecteur-organisation) |

## Ajouter votre connecteur (Free, Pro et Max) {#ajouter-connecteur}

1. Dans claude.ai, ouvrez [Customize › Connectors](https://claude.ai/customize/connectors).
2. Cliquez sur **+ Add**.
3. Cliquez sur **Add custom connector**.
4. Dans **Name**, saisissez `Flow Analytics Pro`.
5. Dans **MCP server URL**, saisissez `https://mcp.flowanalyticspro.com/mcp`.
6. Cliquez sur **Continue**.
7. Laissez **OAuth client** sur **Use Claude’s published identity (Recommended)**. Il n’y a ni identifiant ni secret à saisir.
8. Laissez **Request headers** vide.
9. Cliquez sur **Add**.

Passez ensuite à [Autoriser Claude](#autoriser-claude).

Avec l’offre Free, claude.ai n’accepte qu’un seul connecteur personnalisé.

## Le connecteur de votre organisation (Team et Enterprise) {#connecteur-organisation}

Un propriétaire de l’organisation Claude ajoute le connecteur une fois pour tous. Cela ne donne accès à aucune donnée : chaque membre se connecte ensuite avec son compte FAP, et doit avoir son propre accès distant.

**Le propriétaire de l’organisation Claude**

1. Ouvrez [Organization settings › Connectors](https://claude.ai/admin-settings/connectors).
2. Cliquez sur **Add**.
3. Survolez **Custom**, puis choisissez **Web**.
4. Saisissez les mêmes réglages que ci-dessus, étapes 4 à 8.
5. Cliquez sur **Add**.

Facultatif : dans les autorisations des outils, choisissez **Always allow** pour éviter une confirmation à chaque appel. Les 15 outils de FAP sont en lecture seule.

**Chaque membre**

1. Dans claude.ai, ouvrez [Customize › Connectors](https://claude.ai/customize/connectors).
2. Repérez `Flow Analytics Pro` dans la liste.
3. Suivez les étapes de [Autoriser Claude](#autoriser-claude).

## Autoriser Claude {#autoriser-claude}

1. À côté de `Flow Analytics Pro`, cliquez sur **Connect**. Un onglet s’ouvre sur FAP.
2. Connectez-vous à FAP, si on vous le demande.
3. Vérifiez votre accès sur la page « Claude souhaite se connecter à Flow Analytics Pro » : ses domaines, ses restrictions et sa date d’expiration.
4. Cliquez sur **Autoriser**.

Si FAP indique que vous n’avez pas d’accès distant, demandez-en un à votre administrateur, puis cliquez de nouveau sur **Connect**.

## Claude Desktop et mobile {#desktop-et-mobile}

Le connecteur suit votre compte Claude. Une fois connecté dans claude.ai, il est disponible dans Claude Desktop et dans les applications iOS et Android, sans rien installer.

Si Claude Desktop ne le propose pas :

1. Quittez complètement Claude Desktop (Cmd+Q sur macOS).
2. Rouvrez-le.
3. Dans une conversation, cliquez sur **+**, puis sur **Connectors**.
4. Vérifiez que `Flow Analytics Pro` est activé.

## Claude Code {#claude-code}

Si vous utilisez Claude Code avec votre abonnement claude.ai, tapez d’abord `/mcp` : le connecteur peut déjà y être, sous le nom `claude.ai Flow Analytics Pro`. S’il n’y est pas :

1. Dans un terminal, ajoutez le serveur :

```bash
claude mcp add --transport http --scope user fap-remote https://mcp.flowanalyticspro.com/mcp
```

2. Dans Claude Code, tapez `/mcp`.
3. Choisissez `fap-remote`.
4. Choisissez **Authenticate**. Le navigateur s’ouvre sur FAP.
5. Connectez-vous à FAP, si on vous le demande.
6. Cliquez sur **Autoriser**.

`/mcp` affiche ensuite `fap-remote` connecté, avec 15 outils.

## Vérifier {#verifier}

1. Ouvrez une nouvelle conversation dans Claude.
2. Demandez : « Quels projets FAP peux-tu lire ? »

Claude liste les projets que votre accès permet de voir. S’il en manque un, demandez à votre administrateur de vérifier les restrictions de votre accès.

## Se déconnecter ou renouveler {#se-deconnecter}

**Dans claude.ai**

1. Ouvrez [Customize › Connectors](https://claude.ai/customize/connectors).
2. Ouvrez le menu **…** de `Flow Analytics Pro`.
3. Choisissez **Disconnect** pour vous déconnecter, ou **Remove** pour retirer le connecteur.

**Dans Claude Code**

1. Tapez `/mcp`.
2. Choisissez `fap-remote`.
3. Choisissez **Clear authentication**.

**Quand votre accès expire**

Claude renouvelle seul la connexion jusqu’à la date d’expiration choisie par votre administrateur. Après cette date :

1. Demandez un nouvel accès distant à votre administrateur.
2. Cliquez de nouveau sur **Connect**.

## Bon à savoir {#bon-a-savoir}

- Si les outils de FAP apparaissent deux fois, un autre connecteur ou plugin FAP est actif. N’en gardez qu’un par conversation.
- Les écrans de Claude évoluent souvent. Si un libellé a changé, voyez l’[aide d’Anthropic sur les connecteurs personnalisés](https://support.claude.com/en/articles/11175166-get-started-with-custom-connectors-using-remote-mcp).

## Voir aussi {#voir-aussi}

[9.1 Présentation du serveur MCP](./serveur-mcp.md) · [9.2 Gérer les accès MCP](./mcp-gerer-acces.md) · [1.3 Se connecter à FAP](../1-prise-en-main/se-connecter.md) · [9.6 Utiliser FAP dans Claude](./mcp-utiliser.md) · [9.7 Sécurité et dépannage](./mcp-securite-depannage.md)
