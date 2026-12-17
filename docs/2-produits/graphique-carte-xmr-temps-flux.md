---
id: graphique-carte-xmr-temps-flux
slug: /graphique-carte-xmr-temps-flux
title: "2.5.6 Carte XmR du temps de flux"
sidebar_label: "2.5.6 Carte XmR du temps de flux"
sidebar_position: 5.06
guide_version: "8.1"
---

## À quoi sert ce graphique {#a-quoi-sert-ce-graphique}

La Carte XmR du temps de flux est une carte de contrôle : elle suit le temps de flux des tickets terminés, un ticket après l’autre, et le compare aux limites naturelles du processus. Elle répond à deux questions : le temps de flux est-il stable, donc prévisible, et quels tickets ou quelles périodes sortent du fonctionnement habituel ?

Elle complète les autres graphiques du temps de flux : le [Nuage de points du temps de flux](./graphique-nuage-points-temps-flux.md) montre chaque ticket à sa date ; l’[Évolution du temps de flux](./graphique-evolution-temps-flux.md) résume chaque mois ; la Carte XmR place les tickets dans l’ordre de leur fin et ajoute l’écart d’un ticket au suivant, pour distinguer la variation normale des vrais signaux.

## Pour qui {#pour-qui}

- **Scrum Master, coach agile** : savoir si un temps de flux long est un accident ou un signal, et ne lancer une action d’amélioration que sur un vrai signal.
- **Product Owner, responsable de livraison** : vérifier que le processus est assez stable pour que ses délais passés servent à prévoir.
- **Manager** : voir si un changement d’organisation ou de pratique a déplacé le temps de flux.

## Comment y accéder {#comment-y-acceder}

En-tête du produit › Graphiques › Carte XmR du temps de flux.

## Ce que vous voyez {#ce-que-vous-voyez}

| Élément | Ce qu’il montre |
| --- | --- |
| La carte des valeurs individuelles (X) | Un point par ticket terminé, dans l’ordre de sa fin, avec son temps de flux en jours. |
| La ligne centrale | La moyenne du temps de flux sur la période. |
| Les lignes LNPL et UNPL | Les limites naturelles du processus, basse et haute : la plage dans laquelle le temps de flux varie normalement. Voir le [Nuage de points du temps de flux](./graphique-nuage-points-temps-flux.md#ce-que-vous-voyez). |
| La carte des étendues mobiles (mR) | Pour chaque ticket, l’écart de temps de flux avec le ticket précédent : elle montre si la variation d’un ticket à l’autre reste habituelle. |
| La moyenne et la limite des étendues mobiles | L’écart moyen d’un ticket au suivant, et la limite au-delà de laquelle un écart est inhabituel. |
| La légende | Chaque ligne du graphique, avec sa valeur en jours. |
| Sélection multiple | Au-dessus du graphique, l’interrupteur qui permet de lister les tickets de plusieurs points à la fois. |
| Le panneau Filtres | À gauche : Période, Première étape, Dernière étape, Temps de blocage, puis les filtres des tickets. La flèche ‹ replie le panneau. |

## Ce que vous pouvez faire {#ce-que-vous-pouvez-faire}

Les actions communes à tous les graphiques (filtrer, afficher le tableau, demander une analyse à Alice) sont décrites dans [2.5 Les graphiques](./produit-graphiques.md). Période, Première et Dernière étape, Temps de blocage et les filtres des tickets fonctionnent comme pour l’[Histogramme du temps de flux](./graphique-histogramme-temps-flux.md#ce-que-vous-pouvez-faire). La liste des tickets et la fiche détaillée d’un ticket fonctionnent comme pour le [Suivi du débit](./graphique-suivi-debit.md#ce-que-vous-pouvez-faire). Propres à ce graphique :

- **Choisir le temps mesuré** : avec Première étape et Dernière étape, passez par exemple du temps de cycle au temps de traversée. Les points, la ligne centrale et les limites sont recalculés.
- **Lire le détail d’un point** : survolez-le pour voir son ticket et son temps de flux.
- **Lister les tickets d’un point** : cliquez dessus. La liste s’ouvre à droite ; Colonnes y ajoute d’autres colonnes.
- **Voir le détail d’un ticket** : cliquez sur un ticket de la liste. Sa fiche détaillée donne ses temps, son efficience, son temps de blocage et son parcours étape par étape ; le bouton Ouvrir le ticket dans Jira l’ouvre dans Jira.
- **Lister les tickets de plusieurs points** : activez Sélection multiple, puis Maj + clic sur d’autres points.
- **Exporter le graphique** : le bouton … l’exporte en image ou en données, ou l’imprime ; l’icône voisine l’affiche en plein écran.

## Comment le lire {#comment-le-lire}

Lisez la carte en trois temps :

1. **Les points entre les limites** : c’est la variation normale du processus. Tant que les points restent entre LNPL et UNPL, chercher la cause d’un ticket plus long que les autres ne mène à rien : seul un changement du processus réduira les délais.
2. **Les signaux** : un point au-delà de UNPL est un ticket qui sort du fonctionnement habituel ; une longue série de points du même côté de la ligne centrale indique que le temps de flux s’est déplacé. Ce sont les cas à comprendre.
3. **Les étendues mobiles** : un pic au-delà de leur limite marque un saut brutal d’un ticket au suivant ; une carte des étendues calme confirme que la variation reste habituelle.

Un processus stable est prévisible : ses délais passés servent alors à annoncer les délais futurs.

## Cas d’usage {#cas-dusage}

| Situation | Ce que montre le graphique | Ce qu’on en conclut |
| --- | --- | --- |
| Un ticket a pris beaucoup plus de temps que d’habitude. | Son point reste sous UNPL. | Une variation normale : inutile d’en chercher la cause ; pour aller plus vite, il faut changer le processus. |
| Quelques tickets sont nettement au-dessus de UNPL. | Des points isolés au-delà de la limite, et des pics sur la carte des étendues. | Des causes particulières : ouvrir ces tickets et chercher ce qui les a retenus (blocage, dépendance, oubli). |
| L’équipe a changé sa façon de travailler. | Depuis, une longue série de points sous la ligne centrale. | Le temps de flux a baissé durablement : réduire la période à l’après-changement pour recalculer les limites. |
| On veut savoir si les délais passés permettent de prévoir. | Peu de points hors limites et pas de longue série d’un même côté. | Le processus est stable : ses délais servent de base fiable aux prévisions. |

## Signaux à surveiller {#signaux-a-surveiller}

| Signal | Ce qu’il peut indiquer |
| --- | --- |
| Un point au-delà de UNPL | Une cause particulière : blocage long, dépendance externe, ticket oublié ou clôturé après coup. |
| Une longue série de points du même côté de la ligne centrale | Un déplacement durable du temps de flux, à la hausse ou à la baisse. |
| Un pic sur la carte des étendues mobiles | Un saut brutal d’un ticket au suivant. |
| Des limites très écartées | Un processus très variable : des délais difficiles à annoncer. |
| Beaucoup de points à 0 jour | Des tickets fermés sans traverser le flux. |

## L’analyse d’Alice {#lanalyse-dalice}

Sur ce graphique, Alice produit un rapport en plusieurs parties, relevées sur la prise.

Le rapport se télécharge en HTML ou en PDF.

**Comment s’en servir.** Partez de la synthèse, puis confrontez les signaux qu’elle relève au tableau [Signaux à surveiller](#signaux-a-surveiller). Ouvrez les tickets cités et décidez avec l’équipe s’il s’agit de causes particulières ou d’un déplacement du processus.

## Bon à savoir {#bon-a-savoir}

- Seuls les tickets terminés sont comptés. Un ticket en cours depuis longtemps n’apparaît pas encore : suivez-le avec le Vieillissement.
- Les temps de flux sont comptés en jours ouvrés, selon le calendrier du produit : voir [2.9 Les réglages du produit](./produit-reglages.md).
- Alice analyse au plus les 3 derniers mois : si la période du graphique est plus longue, une note le signale en tête du rapport. Ses chiffres, ses limites par exemple, peuvent donc différer de ceux du graphique.
- Les valeurs proposées à l’ouverture du graphique (période, étapes, filtres) viennent des réglages par défaut du produit : voir [2.9 Les réglages du produit — Réglages par défaut](./produit-reglages.md#reglages-par-defaut).

## Voir aussi {#voir-aussi}

[2.5 Les graphiques](./produit-graphiques.md) · [2.5.4 Nuage de points du temps de flux](./graphique-nuage-points-temps-flux.md) · [2.5.5 Évolution du temps de flux](./graphique-evolution-temps-flux.md) · [2.6 La liste des tickets](./produit-liste-tickets.md) · [2.9 Les réglages du produit — Réglages par défaut](./produit-reglages.md#reglages-par-defaut)
