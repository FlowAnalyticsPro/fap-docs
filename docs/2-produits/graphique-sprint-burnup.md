---
id: graphique-sprint-burnup
slug: /graphique-sprint-burnup
title: "2.5.11 Sprint Burnup"
sidebar_label: "2.5.11 Sprint Burnup"
sidebar_position: 5.11
guide_version: "8.1"
---

<!-- Brouillon rédigé avant les prises : ce qui est propre au graphique (choix du sprint, unité, courbes, ajouts et retraits, réglages, survol, colonnes de la liste, export, rapport d’Alice) est à ajuster sur la prise FR. -->

## À quoi sert ce graphique {#a-quoi-sert-ce-graphique}

Le Sprint Burnup montre, jour après jour, le travail terminé dans un sprint et le compare au travail prévu. Il répond à deux questions : le sprint avance-t-il assez vite pour finir à temps, et son périmètre a-t-il changé en route ?

Son intérêt est de séparer ces deux questions. Le Sprint Burndown ne montre que le travail restant : quand il stagne, on ne sait pas si l’équipe n’avance plus ou si du travail s’est ajouté. Le Sprint Burnup, lui, distingue ce qui est terminé de ce qui est à faire.

La Vélocité compare les sprints entre eux ; le Sprint Burnup regarde l’intérieur d’un seul sprint. Le [Suivi du débit](./graphique-suivi-debit.md) compte les tickets terminés par période, sans tenir compte de ce qui était prévu. Le [Vieillissement](./graphique-vieillissement.md) désigne les tickets en cours à débloquer : c’est le complément naturel quand le sprint prend du retard.

## Pour qui {#pour-qui}

- **Équipe** : voir au Daily si l’objectif du sprint reste atteignable, et s’adapter pendant qu’il est encore temps.
- **Scrum Master, coach agile** : repérer les ajouts en cours de sprint et les fins de sprint précipitées, et en parler en rétrospective.
- **Product Owner** : voir l’effet d’un ajout sur le sprint, et décider de ce qui doit en sortir.

## Comment y accéder {#comment-y-acceder}

En-tête du produit › Graphiques › Sprint Burnup.

## Ce que vous voyez {#ce-que-vous-voyez}

<!-- Figure 72 : le graphique, à monter depuis la prise. -->

| Élément | Ce qu’il montre |
| --- | --- |
| Le graphique <!-- axes, unité, courbes, repères et légende à relever ; une partie par graphique s’il y en a plusieurs --> | Les jours du sprint et l’avancement du travail. |
| Le panneau Filtres | À gauche : les réglages du graphique, puis les filtres des tickets. La flèche ‹ replie le panneau. <!-- choix du sprint et réglages à relever --> |

## Ce que vous pouvez faire {#ce-que-vous-pouvez-faire}

Les actions communes à tous les graphiques (filtrer, afficher le tableau, demander une analyse à Alice) sont décrites dans [2.5 Les graphiques](./produit-graphiques.md). La liste des tickets et la fiche détaillée d’un ticket fonctionnent comme pour le [Suivi du débit](./graphique-suivi-debit.md#ce-que-vous-pouvez-faire). Propres à ce graphique :

<!-- À relever sur la prise : choix du sprint, unité, filtres, survol, liste des tickets et ses colonnes, sélection multiple, zoom, export, plein écran. -->

- **Choisir le sprint** : le graphique porte sur un sprint à la fois. <!-- à confirmer -->
- **Voir le détail d’un ticket** : cliquez sur un ticket de la liste. Le bouton Ouvrir le ticket dans Jira l’ouvre dans Jira. <!-- à confirmer -->

<!-- Figures : tickets sélectionnés, fiche d’un ticket. -->

## Comment le lire {#comment-le-lire}

<!-- Adapter aux courbes réellement affichées. -->

Lisez le graphique en trois temps :

1. **Le périmètre** : a-t-il bougé depuis le début du sprint ? Une hausse signale du travail ajouté, une baisse du travail retiré.
2. **Le travail terminé** : monte-t-il régulièrement ? Un long palier suivi d’une forte hausse signale des tickets finis tous ensemble, donc un risque découvert tard.
3. **L’écart entre les deux** : c’est ce qui reste à faire. Comparez-le au nombre de jours restants : l’écart doit se refermer avant la fin du sprint.

Un palier en début de sprint est normal : les premiers tickets viennent d’être commencés. Il devient un signal s’il dure jusqu’au milieu du sprint.

Le graphique dit si le sprint avance, pas s’il atteint son objectif : une équipe peut terminer beaucoup de tickets et manquer celui qui compte. Lisez-le avec l’objectif du sprint en tête, et non comme une note donnée à l’équipe.

## Cas d’usage {#cas-dusage}

| Situation | Ce que montre le graphique | Ce qu’on en conclut |
| --- | --- | --- |
| À mi-sprint, l’équipe se demande si elle finira à temps. | Le travail terminé est loin du périmètre, et l’écart ne se réduit pas. | Se concentrer sur l’objectif du sprint et revoir le reste avec le Product Owner dès maintenant. |
| L’équipe a beaucoup livré, mais le sprint n’est pas fini. | Le travail terminé monte régulièrement, le périmètre aussi. | Le rythme n’est pas en cause : ce sont les ajouts. Pour chaque ajout, décider de ce qui sort. |
| Presque rien n’est terminé avant les derniers jours. | Un long palier, puis une hausse brutale. | Trop de tickets menés de front ou trop gros : en commencer moins, les découper. |
| Le périmètre est atteint avant la fin. | Le travail terminé rejoint le périmètre plusieurs jours plus tôt. | Prendre le prochain ticket du backlog, ou aider à préparer la suite. |
| On prépare la rétrospective. | Les jours où le périmètre a bougé et ceux où rien n’a été terminé. | Partir de ces dates : que s’est-il passé ce jour-là ? |

## Signaux à surveiller {#signaux-a-surveiller}

| Signal | Ce qu’il peut indiquer |
| --- | --- |
| Un périmètre qui monte pendant le sprint | Des urgences, une préparation insuffisante ou un engagement qui n’est pas protégé. |
| Un périmètre qui baisse en fin de sprint | Des tickets retirés pour « finir » le sprint : le travail est reporté, pas terminé. |
| Un long palier du travail terminé | Des blocages, des tickets trop gros ou trop de travail en cours. |
| Une forte hausse le dernier jour | Des validations faites en lot, ou des statuts mis à jour tardivement dans Jira. |
| Le même écart final d’un sprint à l’autre | Un engagement régulièrement supérieur à ce que l’équipe peut terminer. |

## L’analyse d’Alice {#lanalyse-dalice}

<!-- Parties du rapport, note éventuelle, exemple et figure à relever sur la prise. -->

Sur ce graphique, Alice analyse l’avancement du sprint. Le rapport se télécharge en HTML ou en PDF.

**Comment s’en servir.** Confrontez ses constats au tableau [Signaux à surveiller](#signaux-a-surveiller), puis ouvrez les tickets concernés pour en parler avec l’équipe.

## Bon à savoir {#bon-a-savoir}

<!-- À compléter : unité, tickets sans estimation, ajouts et retraits, mode Tableau, jours non ouvrés, sprint en cours ou terminé. -->

- Un ticket ne compte comme terminé que lorsqu’il l’est vraiment : un travail « presque fini » n’apparaît pas.
- Les valeurs proposées à l’ouverture du graphique viennent des réglages par défaut du produit : voir [2.9 Les réglages du produit — Réglages par défaut](./produit-reglages.md#reglages-par-defaut).

## Voir aussi {#voir-aussi}

[2.5 Les graphiques](./produit-graphiques.md) · [2.5.1 Suivi du débit](./graphique-suivi-debit.md) · [2.5.10 Vieillissement](./graphique-vieillissement.md) · [2.4 Les tableaux de bord](./produit-tableaux-de-bord.md) — carte Prédict. Scrum · [2.6 La liste des tickets](./produit-liste-tickets.md) · [2.9 Les réglages du produit — Réglages par défaut](./produit-reglages.md#reglages-par-defaut)
