---
id: graphique-sprint-burndown
slug: /graphique-sprint-burndown
title: "2.5.12 Sprint Burndown"
sidebar_label: "2.5.12 Sprint Burndown"
sidebar_position: 5.12
guide_version: "8.1"
---

<!-- Brouillon rédigé avant les prises : ce qui est propre au graphique (courbes, ligne idéale, choix du sprint, unité, filtres, survol, listes, export, Alice) est à ajuster sur la prise FR. -->

## À quoi sert ce graphique {#a-quoi-sert-ce-graphique}

Le Sprint Burndown montre, jour après jour, le travail qui reste à faire dans un sprint. Il répond à une question : à ce rythme, tout sera-t-il terminé le dernier jour ?

Sa force est sa simplicité : tout tient dans une courbe qui doit descendre jusqu’à zéro. C’est aussi sa limite : quand elle stagne ou remonte, elle ne dit pas si l’équipe n’avance plus ou si du travail s’est ajouté. Le [Sprint Burnup](./graphique-sprint-burnup.md) répond à cette question, car il trace le périmètre et le travail terminé sur deux courbes distinctes.

La Vélocité compare les sprints entre eux ; le Sprint Burndown regarde l’intérieur d’un seul sprint. Le [Suivi du débit](./graphique-suivi-debit.md) compte les tickets terminés par période, sans tenir compte de ce qui reste à faire. Le [Vieillissement](./graphique-vieillissement.md) désigne les tickets en cours à débloquer : c’est le complément naturel quand la courbe ne descend plus.

## Pour qui {#pour-qui}

- **Équipe** : voir au Daily ce qui reste à faire et le temps qui reste pour le faire.
- **Scrum Master, coach agile** : repérer tôt un sprint qui n’avance plus, et en parler avec l’équipe avant la fin.
- **Product Owner** : savoir si tout le travail prévu tiendra dans le sprint, et décider à temps de ce qui peut en sortir.

## Comment y accéder {#comment-y-acceder}

En-tête du produit › Graphiques › Sprint Burndown.

## Ce que vous voyez {#ce-que-vous-voyez}

<!-- Figure 76 : le graphique, à monter depuis la prise. -->

| Élément | Ce qu’il montre |
| --- | --- |
| Le graphique <!-- courbes, noms, axes et repères à relever --> | Les jours du sprint et le travail restant. |
| Le panneau Filtres | À gauche : les réglages du graphique, puis les filtres des tickets. La flèche ‹ replie le panneau. <!-- à relever --> |

## Ce que vous pouvez faire {#ce-que-vous-pouvez-faire}

Les actions communes à tous les graphiques (filtrer, afficher le tableau, voir le détail d’un ticket) sont décrites dans [2.5 Les graphiques](./produit-graphiques.md). La liste des tickets et la fiche détaillée d’un ticket fonctionnent comme pour le [Suivi du débit](./graphique-suivi-debit.md#ce-que-vous-pouvez-faire). Propres à ce graphique :

<!-- À relever sur la prise : choix du sprint, unité, période, filtres, survol, contenu des listes selon la courbe, sélection multiple, zoom, export, plein écran, mode Tableau. -->

- **Choisir le sprint** : le graphique porte sur un sprint à la fois. <!-- à confirmer -->

<!-- Figures 77 à 79 : autre unité, tickets sélectionnés, fiche d’un ticket. -->

## Comment le lire {#comment-le-lire}

<!-- Adapter aux courbes réellement affichées ; exemple chiffré à prendre sur la figure 76 ; calcul de la ligne idéale à refaire. -->

Lisez le graphique en quatre temps :

1. **La pente** : le travail restant descend-il régulièrement ? Un long palier suivi d’une chute signale des tickets finis tous ensemble, donc un risque découvert tard.
2. **La position par rapport à l’idéal** : au-dessus de la ligne, le sprint est en retard sur un rythme régulier ; en dessous, il est en avance. C’est l’inverse du Sprint Burnup.
3. **Les remontées** : quand la courbe remonte, du travail s’est ajouté ou a été rouvert. Ouvrez le [Sprint Burnup](./graphique-sprint-burnup.md) pour voir de combien le périmètre a bougé.
4. **La hauteur du dernier point** : c’est ce qui reste à faire. Comparez-la au nombre de jours restants : la courbe doit atteindre zéro à la fin du sprint.

Un palier en début de sprint est normal : les premiers tickets viennent d’être commencés. Il devient un signal s’il dure jusqu’au milieu du sprint.

Une courbe qui descend ne prouve pas à elle seule que l’équipe avance : retirer du travail du sprint la fait descendre aussi. Et atteindre zéro ne prouve pas que l’objectif du sprint est atteint. Lisez le graphique avec cet objectif en tête, et non comme une note donnée à l’équipe.

## Cas d’usage {#cas-dusage}

| Situation | Ce que montre le graphique | Ce qu’on en conclut |
| --- | --- | --- |
| À mi-sprint, l’équipe se demande si elle finira à temps. | Le travail restant est nettement au-dessus de la ligne idéale, et l’écart se creuse. | Se concentrer sur l’objectif du sprint et revoir le reste avec le Product Owner dès maintenant. |
| L’équipe termine des tickets, mais la courbe ne descend pas. | Un palier, alors que des tickets se terminent. | Les ajouts compensent le travail terminé : le vérifier sur le Sprint Burnup, puis décider de ce qui sort. |
| Presque rien n’est terminé avant les derniers jours. | Un long palier, puis une chute brutale. | Trop de tickets menés de front ou trop gros : en commencer moins, les découper. |
| Tout est terminé avant la fin. | Le travail restant atteint zéro plusieurs jours plus tôt. | Prendre le prochain ticket du backlog, ou aider à préparer la suite. |
| Le sprint se termine avec du travail restant. | La courbe s’arrête au-dessus de zéro. | Décider ticket par ticket : le reprendre au prochain sprint, le découper ou l’abandonner. |

## Signaux à surveiller {#signaux-a-surveiller}

| Signal | Ce qu’il peut indiquer |
| --- | --- |
| Un travail restant qui remonte | Des ajouts en cours de sprint, des tickets rouverts ou une estimation revue à la hausse. |
| Un long palier | Des blocages, des tickets trop gros, trop de travail en cours, ou des ajouts qui compensent le travail terminé. |
| Une chute brutale en fin de sprint | Des validations faites en lot, des statuts mis à jour tardivement dans Jira, ou des tickets retirés du sprint. |
| Une courbe sous la ligne idéale dès les premiers jours | Un engagement prudent, ou des petits tickets passés d’abord. |
| Une courbe en avance en tickets, mais en retard en story points | Les petits tickets passent d’abord ; les gros restent à faire. |
| Le même reste à faire d’un sprint à l’autre | Un engagement régulièrement supérieur à ce que l’équipe peut terminer. |

## L’analyse d’Alice {#lanalyse-dalice}

<!-- Traitement du Sprint Burnup, à garder seulement si la prise montre que le bouton est absent. -->

Ce graphique ne propose pas d’analyse d’Alice : le bouton Analyser avec Alice n’y figure pas. Pour vous faire aider sur un sprint en retard, demandez-lui l’analyse du [Vieillissement](./graphique-vieillissement.md#lanalyse-dalice) : elle désigne les tickets en cours à débloquer ou à finir en premier. Confrontez-la au tableau [Signaux à surveiller](#signaux-a-surveiller), puis parlez-en avec l’équipe.

## Bon à savoir {#bon-a-savoir}

<!-- À vérifier : jours comptés par la ligne idéale, colonnes du mode Tableau. -->

- Un ticket ne quitte le travail restant que lorsqu’il est terminé : un travail « presque fini » compte encore en entier. <!-- à confirmer -->
- En story points, les gros tickets pèsent plus ; en nombre de tickets, tous comptent autant. Les deux lectures peuvent différer : comparez-les avant de conclure.
- Les valeurs proposées à l’ouverture du graphique viennent des réglages par défaut du produit : voir [2.9 Les réglages du produit — Réglages par défaut](./produit-reglages.md#reglages-par-defaut).

## Voir aussi {#voir-aussi}

[2.5 Les graphiques](./produit-graphiques.md) · [2.5.11 Sprint Burnup](./graphique-sprint-burnup.md) · [2.5.1 Suivi du débit](./graphique-suivi-debit.md) · [2.5.10 Vieillissement](./graphique-vieillissement.md) · [2.4 Les tableaux de bord](./produit-tableaux-de-bord.md) — carte Prédict. Scrum · [2.6 La liste des tickets](./produit-liste-tickets.md) · [2.9 Les réglages du produit — Réglages par défaut](./produit-reglages.md#reglages-par-defaut)
