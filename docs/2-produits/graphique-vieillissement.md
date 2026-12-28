---
id: graphique-vieillissement
slug: /graphique-vieillissement
title: "2.5.10 Vieillissement"
sidebar_label: "2.5.10 Vieillissement"
sidebar_position: 5.10
guide_version: "8.1"
video: r2TX_WvqYnc
---

## À quoi sert ce graphique {#a-quoi-sert-ce-graphique}

Le Vieillissement montre l’âge des tickets encore en cours, étape par étape, et le compare à celui qu’avaient les tickets terminés au même endroit du flux. Il répond à une question simple : quels tickets faut-il débloquer ou finir en premier ?

Les autres graphiques du flux regardent le passé : le [Nuage de points du temps de flux](./graphique-nuage-points-temps-flux.md), le [Flux par étape](./graphique-flux-par-etape.md) et le [Flux d’efficience](./graphique-flux-efficience.md) ne comptent que les tickets terminés. Un ticket qui traîne n’y apparaît qu’à la fin, quand il est trop tard pour agir. Le Vieillissement le montre pendant qu’il est encore temps. Le [Flux cumulé](./graphique-flux-cumule.md), lui, suit la quantité de travail dans chaque étape au fil du temps, sans donner l’âge de chaque ticket.

## Pour qui {#pour-qui}

- **Équipe, Scrum Master, coach agile** : repérer chaque jour, au Daily, les tickets qui vieillissent et décider qui aide à les finir.
- **Product Owner, responsable de livraison** : voir les tickets qui dépassent le délai habituel, et prévenir avant l’échéance.
- **Manager** : repérer les blocages et les goulots qui demandent son aide.

## Comment y accéder {#comment-y-acceder}

En-tête du produit › Graphiques › Vieillissement.

## Ce que vous voyez {#ce-que-vous-voyez}

<figure>

![Le Vieillissement, avec le détail d’un point situé au-delà du 85e centile de son étape](/img/fiches/graphique-vieillissement/figure-66.png)

<figcaption>Figure 66 – Le Vieillissement</figcaption>
</figure>

| Élément | Ce qu’il montre |
| --- | --- |
| Les colonnes | Une colonne par étape, dans l’ordre du flux (axe horizontal). Au-dessus, « Tickets : n » donne le nombre de tickets en cours dans l’étape. |
| Les points | Les tickets en cours, placés à leur âge en jours (axe vertical). Plus le point est gros, plus il regroupe de tickets du même âge ; sa couleur est celle de sa zone. |
| Les zones de couleur | Pour chaque étape, six zones du vert au rouge, limitées par les centiles P25, P50, P75, P85 et P98 des tickets terminés. Elles s’élèvent en général d’une étape à l’autre, puisque l’âge s’accumule. |
| Les lignes en pointillés | Les centiles du temps de flux des tickets terminés, du début à la fin : 25 %, 50 %, 75 %, 85 %, 98 %. Seules les lignes comprises dans l’échelle s’affichent. |
| La barre Encours au | La date à laquelle le travail en cours est affiché : au départ, la fin de la période. |
| La note sous le graphique | Les dates des tickets terminés qui ont servi à calculer les zones et les lignes. |
| Sélection multiple | Au-dessus du graphique, l’interrupteur qui permet de lister les tickets de plusieurs points ou étapes à la fois. |
| Le panneau Filtres | À gauche : Étape(s), Bloqué, Durée, Aucune transition depuis, puis les filtres des tickets. La flèche ‹ replie le panneau. |

Pour la lecture des centiles, voir le [Nuage de points du temps de flux](./graphique-nuage-points-temps-flux.md#comment-le-lire).

## Ce que vous pouvez faire {#ce-que-vous-pouvez-faire}

Les actions communes à tous les graphiques (filtrer, afficher le tableau, demander une analyse à Alice) sont décrites dans [2.5 Les graphiques](./produit-graphiques.md). Les filtres des tickets fonctionnent comme pour l’[Histogramme du temps de flux](./graphique-histogramme-temps-flux.md#ce-que-vous-pouvez-faire). La liste des tickets et la fiche détaillée d’un ticket fonctionnent comme pour le [Suivi du débit](./graphique-suivi-debit.md#ce-que-vous-pouvez-faire). Propres à ce graphique :

- **Lire le détail d’un point** : survolez-le pour voir son étape, son âge, son nombre de tickets et sa zone. Au-delà du P85 de l’étape, l’infobulle le signale. Sous le graphique s’affichent aussi les centiles de l’étape survolée.
- **Revenir à une date passée** : faites glisser le curseur de la barre Encours au, puis relâchez-le. Le graphique montre le travail en cours ce jour-là, avec des zones calculées sur les tickets terminés jusqu’à cette date ; la mention Vue historique le rappelle. Fin de période revient à la date la plus récente.
- **Choisir les étapes** : dans Étape(s), retirez une étape ou ajoutez-en une, y compris une étape À faire. Toutes et Aucune sélectionnent ou vident la liste.
- **Isoler les tickets bloqués** : dans Bloqué, choisissez Tous, Oui ou Non.
- **Mesurer le temps dans l’étape** : l’interrupteur Durée passe de Totale (tout le temps passé en cours) à Étape (seulement le temps passé dans l’étape actuelle). Vous voyez alors où les tickets sont arrêtés, et non plus depuis quand ils sont commencés.
- **Repérer les tickets immobiles** : activez Aucune transition depuis et indiquez un nombre de jours. Seuls restent les tickets qui n’ont pas changé d’étape depuis ce délai.
- **Lister les tickets d’un point ou d’une étape** : cliquez sur un point, ou sur « Tickets : n » pour toute l’étape. La liste s’ouvre à droite. Elle donne pour chaque ticket son vieillissement, avec la couleur de sa zone, le temps passé dans l’étape et son blocage ; le bouton Colonnes choisit les colonnes affichées.
- **Lister les tickets de plusieurs points** : activez Sélection multiple, ou utilisez Maj + clic. La liste indique le nombre de points sélectionnés et regroupe les tickets par âge et par étape.
- **Voir le détail d’un ticket** : cliquez sur un ticket de la liste. Sa fiche donne son vieillissement, la part passée dans l’étape actuelle, sa zone et son parcours étape par étape ; les flèches passent au ticket précédent ou suivant, et le bouton Ouvrir le ticket dans Jira l’ouvre dans Jira.
- **Exporter le graphique** : le bouton … l’exporte en image (PNG, JPG, SVG ou PDF) ou en données (JSON, CSV, XLSX, HTML ou PDF), ou l’imprime (Imprimer) ; l’icône voisine l’affiche en plein écran.

Les réglages du panneau Filtres s’appliquent avec le bouton Appliquer ; la barre Encours au agit dès que vous relâchez le curseur.

<figure>

![Le Vieillissement à une date passée, avec la mention Vue historique et le bouton Fin de période](/img/fiches/graphique-vieillissement/figure-67.png)

<figcaption>Figure 67 – Le travail en cours à une date passée</figcaption>
</figure>

<figure>

![Le Vieillissement avec la durée par étape et les seuls tickets sans transition depuis 10 jours](/img/fiches/graphique-vieillissement/figure-68.png)

<figcaption>Figure 68 – Le temps dans l’étape des tickets immobiles depuis 10 jours</figcaption>
</figure>

<figure>

![Les tickets de cinq points sélectionnés dans deux étapes, regroupés par âge et par étape](/img/fiches/graphique-vieillissement/figure-69.png)

<figcaption>Figure 69 – Les tickets de plusieurs points sélectionnés</figcaption>
</figure>

<figure>

![La fiche détaillée d’un ticket en cours, avec son vieillissement, sa zone, son parcours et l’infobulle du bouton Ouvrir le ticket dans Jira](/img/fiches/graphique-vieillissement/figure-70.png)

<figcaption>Figure 70 – La fiche détaillée d’un ticket en cours</figcaption>
</figure>

## Comment le lire {#comment-le-lire}

Lisez le graphique de droite à gauche, du plus près de la fin au plus loin :

1. **Les points rouges** : commencez par eux. Leur âge dépasse celui de 85 % des tickets terminés au même endroit. Ce sont des exceptions à traiter, pas des tickets « presque finis ».
2. **Les points orange et jaunes hauts** : ils sont encore dans la norme, mais approchent de la limite. C’est là qu’une aide a le plus d’effet : le retard n’est pas encore pris.
3. **Les colonnes chargées** : comparez les nombres de tickets par étape. Une étape qui en accumule beaucoup est un goulot, surtout si ses points sont hauts.
4. **Le temps dans l’étape** : passez Durée sur Étape. Un ticket âgé mais arrivé récemment dans l’étape a perdu son temps plus tôt ; un ticket arrêté ici depuis longtemps est à débloquer maintenant.

La couleur compte plus que la hauteur : cinq jours peuvent être normaux dans la dernière étape et anormaux dans la première.

L’âge ne dit pas pourquoi un ticket est encore en cours : il peut être bloqué, trop gros, en attente d’une réponse ou oublié. Le graphique dit de quels tickets parler ; l’équipe dit pourquoi.

## Cas d’usage {#cas-dusage}

| Situation | Ce que montre le graphique | Ce qu’on en conclut |
| --- | --- | --- |
| Le Daily passe en revue les personnes, pas le travail. | Quelques points rouges près de la fin du flux. | Commencer par eux : que faut-il pour les finir aujourd’hui ? |
| L’équipe veut commencer un nouveau ticket. | Une étape accumule les tickets alors que les suivantes sont presque vides. | Finir avant de commencer : aider cette étape et limiter le travail en cours. |
| Un ticket est annoncé « presque fini » depuis des semaines. | Son point dépasse le P85 de l’étape. | L’engagement est déjà compromis : le découper, demander de l’aide ou prévenir le demandeur. |
| Des tickets restent en cours alors que personne n’y travaille. | Avec Aucune transition depuis, ils restent seuls à l’écran. | Décider pour chacun : le reprendre, le remettre au backlog ou le fermer. |
| On prépare la rétrospective. | La barre Encours au montre des points déjà hauts plusieurs semaines plus tôt. | Le signal existait : chercher pourquoi il n’a pas été traité à ce moment-là. |

## Signaux à surveiller {#signaux-a-surveiller}

| Signal | Ce qu’il peut indiquer |
| --- | --- |
| Des points au-delà du P85 de leur étape | Un blocage, une dépendance ou un ticket trop gros. |
| Une étape qui concentre les tickets | Un goulot : revue, validation ou test qui ne suit pas. |
| Des points rouges dès les premières étapes | Des tickets commencés puis laissés de côté. |
| Des tickets sans transition depuis longtemps | Des tickets oubliés, ou des statuts qui ne sont plus mis à jour dans Jira. |
| Des points qui montent d’une semaine à l’autre | Des tickets commencés plus vite qu’ils ne sont finis : les temps de flux vont se dégrader. |

## L’analyse d’Alice {#lanalyse-dalice}

Sur ce graphique, Alice passe en revue le travail en cours et désigne les tickets à traiter en premier. Son rapport reprend en tête le nombre de tickets en cours, les types de tickets et les filtres. Si la période du graphique est plus longue, une note précise que l’analyse porte au plus sur les 3 derniers mois. Le rapport comprend :

- **Synthèse** : le nombre de tickets en cours, l’étape la plus chargée, les dépassements et les tickets bloqués.
- **Vue d’ensemble de l’encours** : les tickets en étape d’attente, les tickets bloqués et la répartition par zone. Un encadré explique le SLE, le niveau de service attendu : le délai dans lequel l’équipe termine habituellement un ticket, ici le P85.
- **Actions immédiates** : les tickets à traiter, classés par gravité, avec leur âge, leur temps de blocage et ce qui leur reste avant le SLE, ou son dépassement.
- **Analyses par étape** : pour chaque étape, active ou en attente, son nombre de tickets, ses tickets à risque et ses âges moyen et maximal, au total et dans l’étape.
- **Risques identifiés**, avec leur probabilité et leur impact, **Questions de rétrospective** et **Limites de l’analyse**.

Le rapport se télécharge en HTML ou en PDF.

<figure>

![L’analyse d’Alice du Vieillissement, avec la synthèse et la vue d’ensemble de l’encours](/img/fiches/graphique-vieillissement/figure-71.png)

<figcaption>Figure 71 – L’analyse d’Alice du Vieillissement</figcaption>
</figure>

**Exemple.** Sur 27 tickets en cours, Alice relève un goulot à la dernière étape du flux, qui en concentre 12, soit 44,4 %. Huit tickets dépassent le P75 de 22 jours ; le plus ancien a 45 jours, pour un SLE de 29 jours. Elle place pourtant en tête de ses actions un ticket de 18 jours : il est bloqué depuis 13 jours et atteindra le SLE dans 11 jours si rien ne change. Elle signale aussi que six tickets viennent d’entrer dans une étape en amont, alors que la dernière étape est déjà saturée. Parmi ses questions de rétrospective : faut-il limiter le travail en cours dans cette étape ?

**Comment s’en servir.** Partez des actions immédiates : ouvrez chaque ticket cité et décidez de la prochaine action et de qui s’en charge. Confrontez ensuite les analyses par étape au tableau [Signaux à surveiller](#signaux-a-surveiller) pour voir s’il s’agit de cas isolés ou d’un goulot. Les questions de rétrospective sont un bon point de départ pour en parler avec l’équipe.

## Bon à savoir {#bon-a-savoir}

- Seuls les tickets en cours à la date choisie sont affichés. Dès qu’un ticket est terminé, il quitte ce graphique et rejoint ceux des tickets terminés, comme le [Nuage de points du temps de flux](./graphique-nuage-points-temps-flux.md).
- L’âge d’un ticket est le temps passé dans les étapes choisies, au départ toutes les étapes en cours. L’attente avant le début du travail n’est comptée que si vous ajoutez une étape À faire.
- Avec Durée sur Étape, les zones sont celles du temps passé dans chaque étape, mais les lignes en pointillés restent celles du temps de flux entier : fiez-vous alors aux zones.
- Les couleurs du rapport d’Alice ne sont pas celles du graphique : elle compare tous les tickets aux centiles du temps de flux entier, pas à ceux de leur étape. Un ticket peut donc être rouge sur le graphique et pas encore dans son rapport.
- Les zones viennent de vos tickets terminés : s’ils sont peu nombreux ou si l’équipe a changé de façon de travailler, elles sont un repère fragile.
- Les temps sont comptés en jours ouvrés, selon le calendrier du produit : voir [2.9 Les réglages du produit](./produit-reglages.md).
- Les valeurs proposées à l’ouverture du graphique viennent des réglages par défaut du produit : voir [2.9 Les réglages du produit — Réglages par défaut](./produit-reglages.md#reglages-par-defaut).
- En mode Tableau, chaque ligne est une étape et chaque colonne un âge en jours : le tableau donne le nombre de tickets. Le bouton Graphique revient au graphique.
- La carte Vieillissement du tableau de bord donne l’âge moyen des tickets à faire ou en cours : voir [2.4 Les tableaux de bord](./produit-tableaux-de-bord.md). Elle ne se compare donc pas directement à ce graphique.

## Voir aussi {#voir-aussi}

[2.5 Les graphiques](./produit-graphiques.md) · [2.5.4 Nuage de points du temps de flux](./graphique-nuage-points-temps-flux.md) · [2.5.8 Flux par étape](./graphique-flux-par-etape.md) · [2.5.9 Flux d’efficience](./graphique-flux-efficience.md) · [2.5.11 Sprint Burnup](./graphique-sprint-burnup.md) · [2.5.12 Sprint Burndown](./graphique-sprint-burndown.md) · [2.5.14 Flux cumulé](./graphique-flux-cumule.md) · [2.4 Les tableaux de bord](./produit-tableaux-de-bord.md) — carte Vieillissement · [2.6 La liste des tickets](./produit-liste-tickets.md) · [2.9 Les réglages du produit — Réglages par défaut](./produit-reglages.md#reglages-par-defaut)
