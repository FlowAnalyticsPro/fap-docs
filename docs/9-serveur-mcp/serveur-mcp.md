---
id: serveur-mcp
slug: /serveur-mcp
title: "9.1 Présentation du serveur MCP"
sidebar_label: "9.1 Présentation"
sidebar_position: 1
guide_version: "8.2"
---

## À quoi ça sert {#a-quoi-ca-sert}

Le serveur MCP de FAP permet à Claude, l’assistant d’Anthropic, de lire vos Métriques de flux et vos Métriques DORA. Vous posez une question en langage courant, Claude répond avec les chiffres de FAP. MCP (Model Context Protocol) est le protocole qui relie un assistant à une application.

Quelques questions possibles :

- « Donne-moi le temps de flux et le débit du projet DEMO sur les 3 derniers mois. »
- « Où est le goulot du projet DEMO ? »
- « Fais l’Analyse 360 du projet DEMO. »

## Comment ça marche {#comment-ca-marche}

<figure>

![Vous posez une question à Claude ; Claude interroge le serveur MCP de FAP, qui lit vos métriques en lecture seule et avec vos droits](/img/fiches/serveur-mcp/figure-112.png)

<figcaption>Figure 112 – De votre question aux chiffres de FAP</figcaption>
</figure>

- **En lecture seule** : Claude ne peut rien modifier, ni dans FAP ni dans Jira.
- **Avec vos droits** : chaque accès est à votre nom. Claude ne voit pas plus que vous.
- **Sous le contrôle de l’administrateur** : il active l’accès MCP, crée les accès et peut les révoquer à tout moment.

## Choisir votre parcours {#choisir-votre-parcours}

La façon de connecter Claude dépend de votre édition de FAP.

| Votre édition | Comment Claude se connecte | Ce qu’il vous faut | Votre fiche |
| --- | --- | --- | --- |
| Cloud | Un connecteur distant : vous vous connectez avec votre compte FAP, sans rien installer | Un accès distant à votre nom | [9.3 Connecter Claude à FAP Cloud](./mcp-connecter-cloud.md) |
| Add-on Jira (Module Jira) | L’extension pour Claude Desktop, ou le plugin pour Claude Code | Une clé MCP à votre nom | [9.4 Connecter Claude à l’add-on Jira](./mcp-connecter-jira.md) |
| On-Premise | La fiche arrive. | La fiche arrive. | 9.5 Connecter Claude à FAP On-Premise (à venir) |

## Qui fait quoi {#qui-fait-quoi}

| Vous êtes | Ce que vous faites | À lire |
| --- | --- | --- |
| Administrateur | Vous activez l’accès MCP, puis vous créez un accès pour chaque personne. | [9.2 Gérer les accès MCP](./mcp-gerer-acces.md) |
| Utilisateur | Vous demandez un accès à votre administrateur, puis vous connectez Claude. | La fiche de votre édition, dans le tableau ci-dessus |

## Ce que Claude peut lire {#ce-que-claude-peut-lire}

Claude dispose de 15 outils de lecture. Il choisit seul ceux qui répondent à votre question.

| Thème | Outils | Ce qu’ils donnent |
| --- | --- | --- |
| Se repérer | 3 | La liste des projets, celle des programmes, et le contexte d’un projet : étapes, types de tickets, période |
| Flux | 7 | Les indicateurs du tableau de bord, la distribution, l’évolution et la répartition par étape du temps de flux, le débit, l’efficience, l’ancienneté du travail en cours |
| Sprints | 1 | L’engagement et la vélocité des derniers sprints d’un projet Scrum |
| Prévision | 1 | La simulation Monte Carlo : quand un nombre de tickets sera terminé, ou combien le seront à une date |
| DORA | 3 | La liste des vues et programmes DORA, les quatre métriques et leur évolution |

Pour une vue DORA, chaque métrique est accompagnée de sa position « Top X % » : la part des équipes qui font aussi bien ou mieux, selon l’étude DORA 2025. Un programme DORA n’a pas de position.

FAP propose aussi cinq analyses guidées, qui enchaînent les bons outils à votre place :

- le diagnostic du flux ;
- le diagnostic DORA ;
- la prévision de livraison ;
- la revue Flow et DORA ;
- l’Analyse 360.

## Bon à savoir {#bon-a-savoir}

- Les chiffres de FAP font foi. Claude peut se tromper dans ses propres calculs et interprétations : vérifiez dans FAP avant une décision importante.
- Un accès peut être limité à certains domaines, projets, programmes ou vues DORA. Si Claude ne trouve pas une donnée, commencez par là.
- Chaque appel de Claude est enregistré dans FAP. Voir [9.2 Gérer les accès MCP, Consulter le journal](./mcp-gerer-acces.md#journal).

## Voir aussi {#voir-aussi}

[1.5 Premiers pas](../1-prise-en-main/premiers-pas.md) · [2.7 La prévision](../2-produits/produit-prevision.md) · [2.8 L’Analyse 360](../2-produits/produit-analyse-360.md) · [9.2 Gérer les accès MCP](./mcp-gerer-acces.md) · [9.3 Connecter Claude à FAP Cloud](./mcp-connecter-cloud.md) · [9.4 Connecter Claude à l’add-on Jira](./mcp-connecter-jira.md) · [9.6 Utiliser FAP dans Claude](./mcp-utiliser.md) · [9.7 Sécurité et dépannage](./mcp-securite-depannage.md)
