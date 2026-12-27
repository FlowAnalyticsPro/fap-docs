---
id: graphique-velocite
slug: /graphique-velocite
title: "2.5.13 Vélocité"
sidebar_label: "2.5.13 Vélocité"
sidebar_position: 5.13
guide_version: "8.1"
---

## À quoi sert ce graphique {#a-quoi-sert-ce-graphique}

La Vélocité compare, sprint après sprint, le travail engagé au début du sprint et le travail terminé à la fin. Elle répond à deux questions : combien de travail l’équipe termine-t-elle habituellement en un sprint, et tient-elle ce qu’elle prévoit ?

Elle sert à préparer le prochain sprint : la vélocité des derniers sprints donne une base pour décider de ce que l’équipe peut prendre.

La Vélocité compare les sprints entre eux ; le [Sprint Burnup](./graphique-sprint-burnup.md) et le [Sprint Burndown](./graphique-sprint-burndown.md) regardent l’intérieur d’un seul sprint. Quand un sprint s’écarte des autres, ouvrez-les pour voir ce qui s’est passé, jour après jour. Le [Suivi du débit](./graphique-suivi-debit.md) compte les tickets terminés par période, sans tenir compte des sprints ni de ce qui était prévu.

## Pour qui {#pour-qui}

- **Équipe** : décider au Sprint Planning d’une quantité de travail réaliste, à partir de ce qu’elle a vraiment terminé.
- **Scrum Master, coach agile** : repérer un engagement régulièrement trop élevé ou une vélocité instable, et en parler en rétrospective.
- **Product Owner** : estimer combien de sprints demande une partie du backlog, avec une fourchette plutôt qu’un chiffre unique.

## Comment y accéder {#comment-y-acceder}

En-tête du produit › Graphiques › Vélocité.

## Ce que vous voyez {#ce-que-vous-voyez}

| Élément | Ce qu’il montre |
| --- | --- |
| L’engagement | Le travail prévu au début du sprint. |
| La vélocité | Le travail terminé à la fin du sprint. |
| La moyenne | La vélocité moyenne des sprints affichés, jusqu’au sprint concerné. |
| Les axes | Les sprints, du plus ancien au plus récent (axe horizontal), et le travail, dans l’unité choisie (axe vertical). |
| Le panneau Filtres | À gauche : les réglages du graphique, puis les filtres des tickets. La flèche ‹ replie le panneau. |

## Ce que vous pouvez faire {#ce-que-vous-pouvez-faire}

Les actions communes à tous les graphiques (filtrer, afficher le tableau, voir le détail d’un ticket) sont décrites dans [2.5 Les graphiques](./produit-graphiques.md). La liste des tickets et la fiche détaillée d’un ticket fonctionnent comme pour le [Suivi du débit](./graphique-suivi-debit.md#ce-que-vous-pouvez-faire). Propres à ce graphique :

- **Choisir les sprints** à comparer.
- **Choisir l’unité** : mesurez le travail en Story Points, en nombre de Tickets, ou avec un autre champ de vos tickets.

## Comment le lire {#comment-le-lire}

Lisez le graphique en quatre temps :

1. **La vélocité, sprint après sprint** : est-elle stable, en hausse, en baisse ? Regardez l’ensemble des sprints, pas seulement le dernier.
2. **La dispersion** : l’écart entre le sprint le plus faible et le plus fort. Plus il est grand, moins la moyenne aide à prévoir.
3. **L’écart entre l’engagement et la vélocité** : s’il se répète dans le même sens, c’est la façon de planifier qu’il faut revoir, pas un sprint en particulier.
4. **La moyenne** : un ordre de grandeur pour le prochain sprint, à corriger selon les absences et les jours fériés.

Le sprint en cours n’est pas terminé : sa vélocité va encore augmenter. Ne le comparez pas aux autres.

La vélocité est propre à une équipe : ses story points ne valent pas ceux d’une autre. Elle sert à prévoir, pas à comparer des équipes ni à fixer un objectif. Une équipe à qui l’on demande d’augmenter sa vélocité finit souvent par augmenter ses estimations.

## Cas d’usage {#cas-dusage}

| Situation | Ce que montre le graphique | Ce qu’on en conclut |
| --- | --- | --- |
| L’équipe prépare le prochain sprint. | Une vélocité proche d’un sprint à l’autre. | S’engager autour de la moyenne, en tenant compte des absences. |
| L’équipe ne termine jamais ce qu’elle prévoit. | Un engagement au-dessus de la vélocité à chaque sprint. | Partir de la vélocité passée plutôt que de l’envie de tout prendre, et garder une marge pour les imprévus. |
| Le Product Owner veut savoir quand une partie du backlog sera finie. | Des sprints faibles et des sprints forts. | Calculer deux scénarios, avec la vélocité basse et la vélocité haute, puis confirmer avec [la prévision](./produit-prevision.md). |
| Un sprint est très en dessous des autres. | Un seul creux, puis un retour au niveau habituel. | Chercher la cause de ce sprint avec le Sprint Burnup, sans changer la façon de planifier. |
| L’équipe a changé de composition. | Une vélocité qui change de niveau et s’y maintient. | Ne garder que les sprints d’après le changement pour prévoir la suite. |

## Signaux à surveiller {#signaux-a-surveiller}

| Signal | Ce qu’il peut indiquer |
| --- | --- |
| Un engagement toujours supérieur à la vélocité | Une planification optimiste, des imprévus non comptés ou du travail reporté de sprint en sprint. |
| Une vélocité toujours supérieure à l’engagement | Un engagement trop prudent, ou beaucoup de travail ajouté en cours de sprint. |
| Une vélocité en dents de scie | Des tickets trop gros, finis juste avant ou juste après la fin du sprint. |
| Une vélocité qui baisse plusieurs sprints de suite | Des blocages, de la dette technique, des interruptions ou une équipe réduite. |
| Une vélocité qui monte en story points, mais pas en tickets | Des estimations qui augmentent, plutôt que davantage de travail terminé. |
| Un engagement qui varie beaucoup d’un sprint à l’autre | Des sprints préparés sans regarder les précédents. |

## L’analyse d’Alice {#lanalyse-dalice}

Ce graphique ne propose pas d’analyse d’Alice : le bouton Analyser avec Alice n’y figure pas. Pour vous faire aider sur une vélocité qui baisse, demandez-lui l’analyse du [Vieillissement](./graphique-vieillissement.md#lanalyse-dalice) : elle désigne les tickets en cours à débloquer ou à finir en premier. Confrontez-la au tableau [Signaux à surveiller](#signaux-a-surveiller), puis parlez-en avec l’équipe.

## Bon à savoir {#bon-a-savoir}

- Un ticket ne compte dans la vélocité que lorsqu’il est terminé : un travail « presque fini » compte pour zéro dans ce sprint.
- En story points, les gros tickets pèsent plus ; en nombre de tickets, tous comptent autant. Comparez les deux lectures avant de conclure.
- Les valeurs proposées à l’ouverture du graphique viennent des réglages par défaut du produit : voir [2.9 Les réglages du produit — Réglages par défaut](./produit-reglages.md#reglages-par-defaut).

## Voir aussi {#voir-aussi}

[2.5 Les graphiques](./produit-graphiques.md) · [2.5.11 Sprint Burnup](./graphique-sprint-burnup.md) · [2.5.12 Sprint Burndown](./graphique-sprint-burndown.md) · [2.5.1 Suivi du débit](./graphique-suivi-debit.md) · [2.4 Les tableaux de bord](./produit-tableaux-de-bord.md) — carte Prédict. Scrum · [2.7 La prévision](./produit-prevision.md) · [2.9 Les réglages du produit — Réglages par défaut](./produit-reglages.md#reglages-par-defaut)
