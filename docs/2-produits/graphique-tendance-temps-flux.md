---
id: graphique-tendance-temps-flux
slug: /graphique-tendance-temps-flux
title: "2.5.7 Tendance du temps de flux"
sidebar_label: "2.5.7 Tendance du temps de flux"
sidebar_position: 5.07
guide_version: "8.1"
---

## À quoi sert ce graphique {#a-quoi-sert-ce-graphique}

La Tendance du temps de flux suit l’évolution du temps de flux des tickets terminés au fil du temps, sous forme de courbes de tendance qui lissent les variations d’un ticket à l’autre. Elle répond à une question : le temps de flux s’améliore-t-il, se dégrade-t-il ou reste-t-il stable ?

Elle complète les autres graphiques du temps de flux : le [Nuage de points du temps de flux](./graphique-nuage-points-temps-flux.md) montre chaque ticket à sa date ; l’[Évolution du temps de flux](./graphique-evolution-temps-flux.md) résume chaque mois par une boîte ; la [Carte XmR du temps de flux](./graphique-carte-xmr-temps-flux.md) dit si le processus est stable. La Tendance donne la direction d’un coup d’œil.

## Pour qui {#pour-qui}

- **Product Owner, responsable de livraison** : vérifier que les délais annoncés restent tenables.
- **Scrum Master, coach agile** : suivre l’effet des actions d’amélioration sur le temps de flux, et en parler en rétrospective.
- **Manager** : voir si un changement d’organisation ou de pratique a infléchi le temps de flux.

## Comment y accéder {#comment-y-acceder}

En-tête du produit › Graphiques › Tendance du temps de flux.

## Ce que vous voyez {#ce-que-vous-voyez}

| Élément | Ce qu’il montre |
| --- | --- |
| Les courbes de tendance | L’évolution du temps de flux des tickets terminés, en jours, au fil du temps. L’axe vertical prend le nom du temps mesuré, par exemple le temps de cycle. |
| La légende | Chaque courbe du graphique. |
| Sélection multiple | Au-dessus du graphique, l’interrupteur qui permet de lister les tickets de plusieurs points à la fois. |
| Le panneau Filtres | À gauche : Période, Première étape, Dernière étape, puis les filtres des tickets. La flèche ‹ replie le panneau. |

## Ce que vous pouvez faire {#ce-que-vous-pouvez-faire}

Les actions communes à tous les graphiques (filtrer, afficher le tableau, demander une analyse à Alice) sont décrites dans [2.5 Les graphiques](./produit-graphiques.md). Période, Première et Dernière étape et les filtres des tickets fonctionnent comme pour l’[Histogramme du temps de flux](./graphique-histogramme-temps-flux.md#ce-que-vous-pouvez-faire). La liste des tickets et la fiche détaillée d’un ticket fonctionnent comme pour le [Suivi du débit](./graphique-suivi-debit.md#ce-que-vous-pouvez-faire). Propres à ce graphique :

- **Choisir le temps mesuré** : avec Première étape et Dernière étape, passez par exemple du temps de cycle au temps de traversée. Les courbes sont recalculées.
- **Lire le détail d’un point** : survolez la courbe pour voir sa valeur.
- **Lister les tickets d’un point** : cliquez dessus. La liste s’ouvre à droite ; Colonnes y ajoute d’autres colonnes.
- **Voir le détail d’un ticket** : cliquez sur un ticket de la liste. Sa fiche détaillée donne ses temps, son efficience, son temps de blocage et son parcours étape par étape ; le bouton Ouvrir le ticket dans Jira l’ouvre dans Jira.
- **Exporter le graphique** : le bouton … l’exporte ou l’imprime ; l’icône voisine l’affiche en plein écran.

## Comment le lire {#comment-le-lire}

Lisez le graphique en trois temps :

1. **La direction** : suivez les courbes de gauche à droite. Si elles montent, l’équipe va plus lentement ; si elles descendent, plus vite.
2. **L’écart entre les courbes** : s’il se creuse, les délais deviennent moins prévisibles ; s’il se resserre, plus prévisibles.
3. **Les ruptures** : un changement net de pente correspond souvent à un événement (changement d’organisation, congés, clôture de tickets anciens). Cliquez sur la courbe à cet endroit pour voir les tickets en cause.

Une tendance lisse les variations : vérifiez-la sur le Nuage de points avant d’en tirer une conclusion.

## Cas d’usage {#cas-dusage}

| Situation | Ce que montre le graphique | Ce qu’on en conclut |
| --- | --- | --- |
| L’équipe a limité son travail en cours il y a trois mois. | Depuis, les courbes descendent. | L’action porte ses fruits : la poursuivre, et revoir les délais annoncés sur la période d’après le changement. |
| Un client trouve que l’équipe livre de plus en plus lentement. | Les courbes montent depuis plusieurs semaines. | La dégradation est réelle : en chercher la cause avec l’équipe (tickets plus gros, plus d’attente, trop de travail en cours). |
| On veut savoir si les délais viennent du travail ou de l’attente avant de commencer. | Avec le backlog comme première étape, les courbes sont nettement plus hautes qu’avec le temps de cycle. | L’attente avant démarrage pèse lourd : revoir l’alimentation du backlog. |

## Signaux à surveiller {#signaux-a-surveiller}

| Signal | Ce qu’il peut indiquer |
| --- | --- |
| Des courbes qui montent durablement | Un temps de flux qui se dégrade : tickets plus gros, plus d’attente, trop de travail en cours. |
| Un écart qui se creuse entre les courbes | Des délais de moins en moins prévisibles. |
| Une rupture de pente | Un événement ponctuel ou un changement d’organisation. |
| Une baisse brutale | Des tickets clôturés sans traverser le flux, ou un changement de périmètre. |

## L’analyse d’Alice {#lanalyse-dalice}

Sur ce graphique, Alice produit un rapport en plusieurs parties, relevées sur la prise.

Le rapport se télécharge en HTML ou en PDF.

**Comment s’en servir.** Partez de la synthèse, puis confrontez la tendance qu’elle décrit au tableau [Signaux à surveiller](#signaux-a-surveiller). Ouvrez les périodes citées pour voir leurs tickets, et décidez avec l’équipe s’il s’agit d’un événement ponctuel ou d’une tendance de fond.

## Bon à savoir {#bon-a-savoir}

- Une tendance lisse les variations : pour voir les tickets un par un, ouvrez le [Nuage de points du temps de flux](./graphique-nuage-points-temps-flux.md) ; pour la dispersion de chaque mois, l’[Évolution du temps de flux](./graphique-evolution-temps-flux.md) ; pour savoir si le processus est stable, la [Carte XmR du temps de flux](./graphique-carte-xmr-temps-flux.md).
- Seuls les tickets terminés sont comptés. Un ticket en cours depuis longtemps n’apparaît pas encore : suivez-le avec le Vieillissement.
- Les temps de flux sont comptés en jours ouvrés, selon le calendrier du produit : voir [2.9 Les réglages du produit](./produit-reglages.md).
- Les valeurs proposées à l’ouverture du graphique (période, étapes, filtres) viennent des réglages par défaut du produit : voir [2.9 Les réglages du produit — Réglages par défaut](./produit-reglages.md#reglages-par-defaut).

## Voir aussi {#voir-aussi}

[2.5 Les graphiques](./produit-graphiques.md) · [2.5.4 Nuage de points du temps de flux](./graphique-nuage-points-temps-flux.md) · [2.5.5 Évolution du temps de flux](./graphique-evolution-temps-flux.md) · [2.5.6 Carte XmR du temps de flux](./graphique-carte-xmr-temps-flux.md) · [2.6 La liste des tickets](./produit-liste-tickets.md) · [2.9 Les réglages du produit — Réglages par défaut](./produit-reglages.md#reglages-par-defaut)
