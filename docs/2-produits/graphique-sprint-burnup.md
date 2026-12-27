---
id: graphique-sprint-burnup
slug: /graphique-sprint-burnup
title: "2.5.11 Sprint Burnup"
sidebar_label: "2.5.11 Sprint Burnup"
sidebar_position: 5.11
guide_version: "8.1"
video: jC0ieL0xR9s
---

## À quoi sert ce graphique {#a-quoi-sert-ce-graphique}

Le Sprint Burnup montre, jour après jour, le travail terminé dans un sprint et le compare au travail prévu. Il répond à deux questions : le sprint avance-t-il assez vite pour finir à temps, et son périmètre a-t-il changé en route ?

Son intérêt est de séparer ces deux questions : il trace le périmètre et le travail terminé sur deux courbes distinctes. Le [Sprint Burndown](./graphique-sprint-burndown.md) présente les mêmes données dans l’autre sens : il trace le travail qui reste à faire, et la courbe doit descendre jusqu’à zéro.

La [Vélocité](./graphique-velocite.md) compare les sprints entre eux ; le Sprint Burnup regarde l’intérieur d’un seul sprint. Le [Suivi du débit](./graphique-suivi-debit.md) compte les tickets terminés par période, sans tenir compte de ce qui était prévu. Le [Vieillissement](./graphique-vieillissement.md) désigne les tickets en cours à débloquer : c’est le complément naturel quand le sprint prend du retard.

## Pour qui {#pour-qui}

- **Équipe** : voir au Daily si l’objectif du sprint reste atteignable, et s’adapter pendant qu’il est encore temps.
- **Scrum Master, coach agile** : repérer les ajouts en cours de sprint et les fins de sprint précipitées, et en parler en rétrospective.
- **Product Owner** : voir l’effet d’un ajout sur le sprint, et décider de ce qui doit en sortir.

## Comment y accéder {#comment-y-acceder}

En-tête du produit › Graphiques › Sprint Burnup.

## Ce que vous voyez {#ce-que-vous-voyez}

<figure>

![Le Sprint Burnup d’un sprint en cours, avec le détail d’un point de la courbe Terminé](/img/fiches/graphique-sprint-burnup/figure-72.png)

<figcaption>Figure 72 – Le Sprint Burnup</figcaption>
</figure>

| Élément | Ce qu’il montre |
| --- | --- |
| La courbe Backlog | Le périmètre du sprint, jour par jour : tout le travail qu’il contient. Elle monte quand du travail est ajouté et baisse quand il en est retiré. |
| La ligne Terminé dans l’idéal | Un repère : le travail qui serait terminé si le sprint avançait au même rythme chaque jour et finissait tout à temps. Elle rejoint la courbe Backlog le dernier jour. |
| La courbe Terminé | Le travail réellement terminé. Pour un sprint en cours, elle s’arrête à aujourd’hui. |
| Les axes | Les jours du sprint (axe horizontal) et le travail, dans l’unité choisie (axe vertical). |
| La barre de navigation | Au-dessus du graphique, un aperçu de tout le sprint, avec deux poignées pour zoomer. |
| Sélection multiple | Au-dessus du graphique, l’interrupteur qui permet de lister les tickets de plusieurs points à la fois. |
| Le panneau Filtres | À gauche : Sprint, Unité (champ) et Période, puis les filtres des tickets. La flèche ‹ replie le panneau. |

## Ce que vous pouvez faire {#ce-que-vous-pouvez-faire}

Les actions communes à tous les graphiques (filtrer, afficher le tableau, voir le détail d’un ticket) sont décrites dans [2.5 Les graphiques](./produit-graphiques.md). La liste des tickets et la fiche détaillée d’un ticket fonctionnent comme pour le [Suivi du débit](./graphique-suivi-debit.md#ce-que-vous-pouvez-faire). Propres à ce graphique :

- **Choisir le sprint** : dans Sprint, prenez le sprint en cours ou un sprint précédent. La Période affiche ses dates ; elle ne se modifie pas.
- **Choisir l’unité** : dans Unité (champ), mesurez le travail en Story Points, en nombre de Tickets, ou avec un autre champ de vos tickets.
- **Filtrer les tickets** : type, priorité, résolution, feature, version, composant, label et story points, puis Appliquer. RÀZ filtres revient aux valeurs par défaut.
- **Lire le détail d’un point** : survolez-le pour voir sa courbe, sa valeur et sa date.
- **Lister les tickets d’un point** : cliquez dessus. La liste s’ouvre à droite. Sur la courbe Backlog, elle donne tous les tickets du sprint ce jour-là ; sur la courbe Terminé, seulement ceux qui sont terminés. La colonne marquée « graphique » porte l’unité du graphique : son total est la valeur du point.
- **Lister les tickets de plusieurs points** : activez Sélection multiple, ou utilisez Maj + clic. La liste indique le nombre de points sélectionnés et regroupe les tickets par point.
- **Zoomer sur une partie du sprint** : déplacez les poignées de la barre de navigation, ou sélectionnez une zone du graphique à la souris. Le bouton − revient à la vue entière.
- **Exporter le graphique** : le bouton … l’exporte en image (PNG, JPG, SVG ou PDF) ou en données (JSON, CSV, XLSX, HTML ou PDF), ou l’imprime (Imprimer) ; l’icône voisine l’affiche en plein écran.

<figure>

![Le même sprint mesuré en nombre de tickets, avec les boutons RÀZ filtres et Appliquer](/img/fiches/graphique-sprint-burnup/figure-73.png)

<figcaption>Figure 73 – Le même sprint, en nombre de tickets</figcaption>
</figure>

<figure>

![Les tickets de quatre points sélectionnés sur la courbe Terminé, regroupés par point](/img/fiches/graphique-sprint-burnup/figure-74.png)

<figcaption>Figure 74 – Les tickets de plusieurs points sélectionnés</figcaption>
</figure>

<figure>

![La fiche détaillée d’un ticket terminé, avec l’infobulle du bouton Ouvrir le ticket dans Jira](/img/fiches/graphique-sprint-burnup/figure-75.png)

<figcaption>Figure 75 – La fiche détaillée d’un ticket</figcaption>
</figure>

## Comment le lire {#comment-le-lire}

Lisez le graphique en quatre temps :

1. **Le périmètre** : la courbe Backlog a-t-elle bougé depuis le début du sprint ? Une hausse signale du travail ajouté, une baisse du travail retiré.
2. **Le travail terminé** : la courbe Terminé monte-t-elle régulièrement ? Un long palier suivi d’une forte hausse signale des tickets finis tous ensemble, donc un risque découvert tard.
3. **La position par rapport à l’idéal** : sous la ligne, le sprint est en retard sur un rythme régulier ; au-dessus, il est en avance.
4. **L’écart entre Backlog et Terminé** : c’est ce qui reste à faire. Comparez-le au nombre de jours restants : l’écart doit se refermer avant la fin du sprint.

Prenez la figure 72 : au 26 décembre, 59 story points sont terminés sur 267, alors que la ligne idéale en attend 156,52. Le périmètre est passé de 250 à 267 depuis le début du sprint, et la courbe Terminé n’a plus monté depuis une semaine. Le retard ne vient donc pas des ajouts, mais de l’arrêt du travail terminé : c’est de lui qu’il faut parler.

La ligne idéale est un repère, pas un objectif : aucun sprint ne la suit exactement. Un palier en début de sprint est normal, car les premiers tickets viennent d’être commencés. Il devient un signal s’il dure jusqu’au milieu du sprint.

Le graphique dit si le sprint avance, pas s’il atteint son objectif : une équipe peut terminer beaucoup de tickets et manquer celui qui compte. Lisez-le avec l’objectif du sprint en tête, et non comme une note donnée à l’équipe.

## Cas d’usage {#cas-dusage}

| Situation | Ce que montre le graphique | Ce qu’on en conclut |
| --- | --- | --- |
| À mi-sprint, l’équipe se demande si elle finira à temps. | La courbe Terminé est nettement sous la ligne idéale, et l’écart se creuse. | Se concentrer sur l’objectif du sprint et revoir le reste avec le Product Owner dès maintenant. |
| L’équipe a beaucoup livré, mais le sprint n’est pas fini. | Le travail terminé monte régulièrement, le périmètre aussi. | Le rythme n’est pas en cause : ce sont les ajouts. Pour chaque ajout, décider de ce qui sort. |
| Presque rien n’est terminé avant les derniers jours. | Un long palier, puis une hausse brutale. | Trop de tickets menés de front ou trop gros : en commencer moins, les découper. |
| Le périmètre est atteint avant la fin. | Le travail terminé rejoint le périmètre plusieurs jours plus tôt. | Prendre le prochain ticket du backlog, ou aider à préparer la suite. |
| On prépare la rétrospective. | Les jours où le périmètre a bougé et ceux où rien n’a été terminé. | Partir de ces dates : que s’est-il passé ce jour-là ? |

## Signaux à surveiller {#signaux-a-surveiller}

| Signal | Ce qu’il peut indiquer |
| --- | --- |
| Un périmètre qui monte pendant le sprint | Des urgences, une préparation insuffisante ou un engagement qui n’est pas protégé. |
| Un périmètre qui baisse en fin de sprint | Des tickets retirés pour « finir » le sprint : le travail est reporté, pas terminé. |
| Un travail terminé qui baisse | Des tickets rouverts, ou retirés du sprint après avoir été terminés. |
| Un long palier du travail terminé | Des blocages, des tickets trop gros ou trop de travail en cours. |
| Une forte hausse le dernier jour | Des validations faites en lot, ou des statuts mis à jour tardivement dans Jira. |
| Une courbe en avance en tickets, mais en retard en story points | Les petits tickets passent d’abord ; les gros restent à faire. |
| Le même écart final d’un sprint à l’autre | Un engagement régulièrement supérieur à ce que l’équipe peut terminer. |

## L’analyse d’Alice {#lanalyse-dalice}

Ce graphique ne propose pas d’analyse d’Alice : le bouton Analyser avec Alice n’y figure pas. Pour vous faire aider sur un sprint en retard, demandez-lui l’analyse du [Vieillissement](./graphique-vieillissement.md#lanalyse-dalice) : elle désigne les tickets en cours à débloquer ou à finir en premier. Confrontez-la au tableau [Signaux à surveiller](#signaux-a-surveiller), puis parlez-en avec l’équipe.

## Bon à savoir {#bon-a-savoir}

- Un ticket ne compte que lorsqu’il est terminé : un travail « presque fini » n’apparaît pas.
- La ligne idéale compte tous les jours du sprint, week-ends compris. Un léger retard le lundi n’est donc pas forcément un signal.
- Chaque jour, elle est calculée sur le périmètre du moment : elle monte donc plus vite quand du travail est ajouté.
- En story points, les gros tickets pèsent plus ; en nombre de tickets, tous comptent autant. Les deux lectures peuvent différer : comparez-les avant de conclure.
- En mode Tableau, chaque colonne est un jour du sprint, avec le backlog du sprint, le travail terminé et le travail terminé dans l’idéal.
- Les valeurs proposées à l’ouverture du graphique viennent des réglages par défaut du produit : voir [2.9 Les réglages du produit — Réglages par défaut](./produit-reglages.md#reglages-par-defaut).

## Voir aussi {#voir-aussi}

[2.5 Les graphiques](./produit-graphiques.md) · [2.5.12 Sprint Burndown](./graphique-sprint-burndown.md) · [2.5.13 Vélocité](./graphique-velocite.md) · [2.5.1 Suivi du débit](./graphique-suivi-debit.md) · [2.5.10 Vieillissement](./graphique-vieillissement.md) · [2.4 Les tableaux de bord](./produit-tableaux-de-bord.md) — carte Prédict. Scrum · [2.6 La liste des tickets](./produit-liste-tickets.md) · [2.9 Les réglages du produit — Réglages par défaut](./produit-reglages.md#reglages-par-defaut)
