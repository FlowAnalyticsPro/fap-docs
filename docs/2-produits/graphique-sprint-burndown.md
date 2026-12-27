---
id: graphique-sprint-burndown
slug: /graphique-sprint-burndown
title: "2.5.12 Sprint Burndown"
sidebar_label: "2.5.12 Sprint Burndown"
sidebar_position: 5.12
guide_version: "8.1"
video: MdGzWIvzd1k
---

## À quoi sert ce graphique {#a-quoi-sert-ce-graphique}

Le Sprint Burndown montre, jour après jour, le travail qui reste à faire dans un sprint et le compare à un rythme idéal. Il répond à une question : à ce rythme, tout sera-t-il terminé le dernier jour ?

Il présente les mêmes données que le [Sprint Burnup](./graphique-sprint-burnup.md), dans l’autre sens. Le Sprint Burndown trace le travail restant : la courbe doit descendre jusqu’à zéro, et on lit directement ce qu’il reste à faire. Le Sprint Burnup trace le travail terminé : la courbe doit monter jusqu’au périmètre, et on lit directement ce que l’équipe a déjà fini. Les deux affichent le périmètre du sprint, avec la courbe Backlog.

La [Vélocité](./graphique-velocite.md) compare les sprints entre eux ; le Sprint Burndown regarde l’intérieur d’un seul sprint. Le [Suivi du débit](./graphique-suivi-debit.md) compte les tickets terminés par période, sans tenir compte de ce qui reste à faire. Le [Vieillissement](./graphique-vieillissement.md) désigne les tickets en cours à débloquer : c’est le complément naturel quand le travail restant ne descend plus.

## Pour qui {#pour-qui}

- **Équipe** : voir au Daily ce qui reste à faire et le temps qui reste pour le faire.
- **Scrum Master, coach agile** : repérer tôt un sprint qui n’avance plus, et en parler avec l’équipe avant la fin.
- **Product Owner** : savoir si tout le travail prévu tiendra dans le sprint, et décider à temps de ce qui doit en sortir.

## Comment y accéder {#comment-y-acceder}

En-tête du produit › Graphiques › Sprint Burndown.

## Ce que vous voyez {#ce-que-vous-voyez}

<figure>

![Le Sprint Burndown d’un sprint en cours, avec le détail d’un point de la courbe Restant à faire](/img/fiches/graphique-sprint-burndown/figure-76.png)

<figcaption>Figure 76 – Le Sprint Burndown</figcaption>
</figure>

| Élément | Ce qu’il montre |
| --- | --- |
| La courbe Restant à faire | Le travail du sprint qui n’est pas terminé, jour par jour. Pour un sprint en cours, elle s’arrête à aujourd’hui. |
| La ligne Restant à faire dans l’idéal | Un repère : le travail qui resterait si le sprint avançait au même rythme chaque jour et finissait tout à temps. Elle atteint zéro le dernier jour. |
| La courbe Backlog | Le périmètre du sprint : tout le travail qu’il contient, terminé ou non. Elle monte quand du travail est ajouté et baisse quand il en est retiré. |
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
- **Lister les tickets d’un point** : cliquez dessus. La liste s’ouvre à droite. Sur la courbe Restant à faire, elle donne les tickets qui ne sont pas terminés ce jour-là ; sur la courbe Backlog, tous les tickets du sprint. La colonne marquée « graphique » porte l’unité du graphique : son total est la valeur du point.
- **Lister les tickets de plusieurs points** : activez Sélection multiple, ou utilisez Maj + clic. La liste indique le nombre de points sélectionnés et regroupe les tickets par point.
- **Zoomer sur une partie du sprint** : déplacez les poignées de la barre de navigation, ou sélectionnez une zone du graphique à la souris. Le bouton − revient à la vue entière.
- **Exporter le graphique** : le bouton … l’exporte en image (PNG, JPG, SVG ou PDF) ou en données (JSON, CSV, XLSX, HTML ou PDF), ou l’imprime (Imprimer) ; l’icône voisine l’affiche en plein écran.

<figure>

![Le même sprint mesuré en nombre de tickets, avec les boutons RÀZ filtres et Appliquer](/img/fiches/graphique-sprint-burndown/figure-77.png)

<figcaption>Figure 77 – Le même sprint, en nombre de tickets</figcaption>
</figure>

<figure>

![Les tickets de trois points sélectionnés sur la courbe Restant à faire, regroupés par point](/img/fiches/graphique-sprint-burndown/figure-78.png)

<figcaption>Figure 78 – Les tickets de plusieurs points sélectionnés</figcaption>
</figure>

<figure>

![La fiche détaillée d’un ticket qui reste à faire, avec son vieillissement, son temps de blocage et son flux d’activité](/img/fiches/graphique-sprint-burndown/figure-79.png)

<figcaption>Figure 79 – La fiche détaillée d’un ticket</figcaption>
</figure>

## Comment le lire {#comment-le-lire}

Lisez le graphique en quatre temps :

1. **Le dernier point** : la hauteur de la courbe Restant à faire, c’est ce qui reste. Comparez-la au nombre de jours restants : la courbe doit atteindre zéro à la fin du sprint.
2. **La position par rapport à l’idéal** : au-dessus de la ligne, le sprint est en retard sur un rythme régulier ; en dessous, il est en avance. C’est l’inverse du Sprint Burnup.
3. **La pente** : le travail restant descend-il régulièrement ? Un long palier suivi d’une chute signale des tickets finis tous ensemble, donc un risque découvert tard.
4. **Les remontées** : regardez alors la courbe Backlog. Si elle monte d’autant, du travail a été ajouté. Si elle ne bouge pas, ou moins, du travail compté comme terminé ne l’est plus.

Prenez la figure 76 : au 25 décembre, il reste 208 story points sur 267, alors que la ligne idéale en attend 119,69. Le travail restant est descendu de 250 à 200 entre le 14 et le 18 décembre, puis il est remonté à 208 le 21 et n’a plus bougé. Ce jour-là, le périmètre a gagné 5 points et le travail restant 8 : 5 viennent d’ajouts, et 3 étaient comptés comme terminés la veille. Mais l’essentiel du retard vient du palier : c’est de lui qu’il faut parler.

La ligne idéale est un repère, pas un objectif : aucun sprint ne la suit exactement. Un palier en début de sprint est normal, car les premiers tickets viennent d’être commencés. Il devient un signal s’il dure jusqu’au milieu du sprint.

Une courbe qui descend ne prouve pas à elle seule que l’équipe avance : retirer du travail du sprint la fait descendre aussi. Et atteindre zéro ne prouve pas que l’objectif du sprint est atteint. Lisez le graphique avec cet objectif en tête, et non comme une note donnée à l’équipe.

## Cas d’usage {#cas-dusage}

| Situation | Ce que montre le graphique | Ce qu’on en conclut |
| --- | --- | --- |
| À mi-sprint, l’équipe se demande si elle finira à temps. | Le travail restant est nettement au-dessus de la ligne idéale, et l’écart se creuse. | Se concentrer sur l’objectif du sprint et revoir le reste avec le Product Owner dès maintenant. |
| L’équipe termine des tickets, mais le travail restant ne descend pas. | Un palier du travail restant, alors que la courbe Backlog monte. | Les ajouts compensent le travail terminé. Pour chaque ajout, décider de ce qui sort. |
| Presque rien n’est terminé avant les derniers jours. | Un long palier, puis une chute brutale. | Trop de tickets menés de front ou trop gros : en commencer moins, les découper. |
| Tout est terminé avant la fin. | Le travail restant atteint zéro plusieurs jours plus tôt. | Prendre le prochain ticket du backlog, ou aider à préparer la suite. |
| Le sprint se termine avec du travail restant. | La courbe Restant à faire s’arrête au-dessus de zéro. | Cliquer sur le dernier point, puis décider ticket par ticket : le reprendre au prochain sprint, le découper ou l’abandonner. |

## Signaux à surveiller {#signaux-a-surveiller}

| Signal | Ce qu’il peut indiquer |
| --- | --- |
| Un travail restant qui remonte avec le périmètre | Des ajouts en cours de sprint : des urgences, une préparation insuffisante ou un engagement qui n’est pas protégé. |
| Un travail restant qui remonte sans le périmètre | Des tickets rouverts : une validation trop rapide ou un défaut découvert après coup. |
| Un long palier | Des blocages, des tickets trop gros ou trop de travail en cours. |
| Une chute brutale en fin de sprint | Des validations faites en lot, ou des statuts mis à jour tardivement dans Jira. |
| Une chute en même temps que le périmètre | Des tickets retirés pour « finir » le sprint : le travail est reporté, pas terminé. |
| Une courbe en avance en tickets, mais en retard en story points | Les petits tickets passent d’abord ; les gros restent à faire. |
| Le même reste à faire d’un sprint à l’autre | Un engagement régulièrement supérieur à ce que l’équipe peut terminer. |

## L’analyse d’Alice {#lanalyse-dalice}

Ce graphique ne propose pas d’analyse d’Alice : le bouton Analyser avec Alice n’y figure pas. Pour vous faire aider sur un sprint en retard, demandez-lui l’analyse du [Vieillissement](./graphique-vieillissement.md#lanalyse-dalice) : elle désigne les tickets en cours à débloquer ou à finir en premier. Confrontez-la au tableau [Signaux à surveiller](#signaux-a-surveiller), puis parlez-en avec l’équipe.

## Bon à savoir {#bon-a-savoir}

- Un ticket ne quitte le travail restant que lorsqu’il est terminé, ou retiré du sprint : un travail « presque fini » compte encore en entier.
- La ligne idéale compte tous les jours du sprint, week-ends compris. Un léger retard le lundi n’est donc pas forcément un signal.
- Chaque jour, elle est calculée sur le périmètre du moment : un ajout la relève pour les jours qui suivent.
- En story points, les gros tickets pèsent plus ; en nombre de tickets, tous comptent autant. Les deux lectures peuvent se contredire : au 18 décembre, le sprint des figures 76 et 77 est en avance en tickets (35 restants pour 36 attendus) et en retard en story points (200 pour 180,69).
- En mode Tableau, chaque colonne est un jour du sprint, avec le backlog du sprint, le travail restant et le travail restant dans l’idéal.
- Les valeurs proposées à l’ouverture du graphique viennent des réglages par défaut du produit : voir [2.9 Les réglages du produit — Réglages par défaut](./produit-reglages.md#reglages-par-defaut).

## Voir aussi {#voir-aussi}

[2.5 Les graphiques](./produit-graphiques.md) · [2.5.11 Sprint Burnup](./graphique-sprint-burnup.md) · [2.5.13 Vélocité](./graphique-velocite.md) · [2.5.1 Suivi du débit](./graphique-suivi-debit.md) · [2.5.10 Vieillissement](./graphique-vieillissement.md) · [2.4 Les tableaux de bord](./produit-tableaux-de-bord.md) — carte Prédict. Scrum · [2.6 La liste des tickets](./produit-liste-tickets.md) · [2.9 Les réglages du produit — Réglages par défaut](./produit-reglages.md#reglages-par-defaut)
