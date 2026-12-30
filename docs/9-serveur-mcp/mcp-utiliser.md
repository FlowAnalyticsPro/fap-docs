---
id: mcp-utiliser
slug: /mcp-utiliser
title: "9.6 Utiliser FAP dans Claude"
sidebar_label: "9.6 Utiliser FAP dans Claude"
sidebar_position: 6
guide_version: "8.2"
---

Une fois Claude connecté, vous posez vos questions en langage courant. Claude choisit les outils de FAP utiles et répond avec les chiffres de FAP.

Si Claude n’est pas encore connecté, commencez par la fiche de votre édition : [9.3 FAP Cloud](./mcp-connecter-cloud.md) ou [9.4 Add-on Jira](./mcp-connecter-jira.md).

## Poser une question {#poser-une-question}

1. Ouvrez une conversation dans Claude.
2. Demandez d’abord : « Quels projets FAP peux-tu lire ? »
3. Posez votre question en nommant le projet et la période.

| Vous voulez | Demandez par exemple |
| --- | --- |
| Voir les chiffres clés | « Donne-moi le temps de flux et le débit du projet DEMO sur les 3 derniers mois. » |
| Trouver ce qui ralentit | « Où est le goulot du projet DEMO ? » |
| Repérer les tickets qui vieillissent | « Quels tickets en cours du projet DEMO sont anormalement vieux ? » |
| Prévoir une livraison | « Quand le projet DEMO aura-t-il terminé 20 tickets ? » |
| Suivre vos déploiements | « Quelles sont les Métriques DORA de la vue DEMO, et comment évoluent-elles ? » |

Vous pouvez poursuivre dans la même conversation : préciser la période, demander une explication, comparer deux projets.

## Lancer une analyse guidée {#analyses-guidees}

Une analyse guidée enchaîne les bons outils à votre place et donne une synthèse avec des recommandations.

| Analyse | Ce qu’elle vous apporte |
| --- | --- |
| **FAP flow diagnostic** | L’état du flux d’un projet : temps de flux, débit, travail en cours, étape la plus lente |
| **FAP DORA diagnostic** | Les quatre Métriques DORA d’une vue ou d’un programme, et la plus faible |
| **FAP delivery forecast** | Quand un nombre de tickets sera terminé, ou combien le seront à une date |
| **FAP Flow and DORA review** | Le bilan croisé du flux d’un projet et de sa vue DORA |
| **FAP 360 analysis** | L’Analyse 360 d’un projet : verdict, dimensions, prévision et recommandations |

**Depuis le menu de Claude**

1. Dans la zone de saisie, cliquez sur le bouton **+**.
2. Cliquez sur **Connecteurs**.
3. Cliquez sur **Ajouter depuis Flow Analytics Pro**.
4. Choisissez l’analyse.
5. Indiquez le projet.
6. Envoyez.

**En une phrase**

Demandez simplement : « Fais l’Analyse 360 du projet DEMO. »

## Obtenir un graphique {#graphiques}

Demandez-le à Claude : « Montre-moi l’évolution du débit du projet DEMO en graphique. » Claude dessine le graphique à partir des chiffres de FAP.

Pour retrouver les graphiques de FAP eux-mêmes, ouvrez [2.5 Les graphiques](../2-produits/produit-graphiques.md).

## Bien lire la réponse {#lire-la-reponse}

- **Les chiffres de FAP font foi.** Claude peut se tromper dans ses propres calculs et interprétations : vérifiez dans FAP avant une décision importante.
- **Une prévision est une probabilité**, pas une promesse. Voir [2.7 La prévision](../2-produits/produit-prevision.md).
- **Les durées sont en jours ouvrés**, sauf les durées DORA, en jours calendaires et en heures.
- **La position « Top X % »** d’une Métrique DORA est la part des équipes qui font aussi bien ou mieux. Plus elle est petite, mieux c’est.

## Bon à savoir {#bon-a-savoir}

- Claude lit seulement : il ne peut rien modifier, ni dans FAP ni dans Jira.
- Si Claude ne trouve pas un projet ou une donnée, votre accès est peut-être limité. Voir [9.7 Messages d’erreur](./mcp-securite-depannage.md#messages-erreur).
- Les messages des outils de FAP sont en anglais, mais vous pouvez poser vos questions en français.

## Voir aussi {#voir-aussi}

[9.1 Présentation du serveur MCP](./serveur-mcp.md) · [9.7 Sécurité et dépannage](./mcp-securite-depannage.md) · [2.7 La prévision](../2-produits/produit-prevision.md) · [2.8 L’Analyse 360](../2-produits/produit-analyse-360.md)
