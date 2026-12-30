---
id: produit-graphiques
slug: /produit-graphiques
title: "2.5 Les graphiques"
sidebar_label: "2.5 Les graphiques"
sidebar_position: 5
guide_version: "8.1"
video: -he4JJysjP0
---

## À quoi sert cet écran

L’onglet Graphiques regroupe tous les graphiques d’un produit. Là où le tableau de bord donne des repères, les graphiques permettent d’analyser le flux en détail : temps de flux, débit, travail en cours, sprints et échéances.

## Comment y accéder

En-tête du produit › Graphiques.

## Ce que vous voyez

- **Graphiques Flow Analytics Pro** : les graphiques fournis par FAP.
- **Graphiques personnalisés** : les graphiques créés pour ce produit, avec le bouton + Nouveau.

| Thème | Graphiques |
| --- | --- |
| Débit | [Suivi du débit](./graphique-suivi-debit.md), [Histogramme de débit](./graphique-histogramme-debit.md) |
| Temps de flux | [Histogramme du temps de flux](./graphique-histogramme-temps-flux.md), [Nuage de points du temps de flux](./graphique-nuage-points-temps-flux.md), [Évolution du temps de flux](./graphique-evolution-temps-flux.md), [Tendance du temps de flux](./graphique-tendance-temps-flux.md), [Carte XmR du temps de flux](./graphique-carte-xmr-temps-flux.md), [Poids des tickets vs Temps de Cycle](./graphique-poids-tickets-temps-cycle.md) |
| Flux et travail en cours | [Flux par étape](./graphique-flux-par-etape.md), [Flux d’efficience](./graphique-flux-efficience.md), [Vieillissement](./graphique-vieillissement.md), [Flux cumulé](./graphique-flux-cumule.md) |
| Sprints | [Sprint Burnup](./graphique-sprint-burnup.md), [Sprint Burndown](./graphique-sprint-burndown.md), [Vélocité](./graphique-velocite.md) |
| Échéances | [Nuage de points des échéances](./graphique-nuage-points-echeances.md), [Histogramme des échéances](./graphique-histogramme-echeances.md) |

<figure>

![Les graphiques d’un produit](/img/fiches/produit-graphiques/figure-14.png)

<figcaption>Figure 14 – Les graphiques d’un produit</figcaption>
</figure>

## Ce que vous pouvez faire

- **Ouvrir un graphique** : cliquez sur son nom. Le graphique s’affiche avec ses filtres à gauche.
- **Filtrer** : choisissez la période, les types de tickets, une version, une feature, un sprint…, puis cliquez sur Appliquer. Le haut du panneau porte les réglages propres au graphique, par exemple le cycle du débit (hebdomadaire, mensuel…). RÀZ filtres revient aux valeurs par défaut.
- **Voir les tickets derrière un chiffre** : cliquez sur une barre. La liste de ses tickets s’affiche à droite. Cliquez sur un ticket pour voir son détail : ses temps de flux et son parcours dans le flux, étape par étape.
- **Afficher les valeurs en tableau** : cliquez sur Tableau, puis sur Graphique pour revenir.
- **Demander une analyse à Alice** : cliquez sur Analyser avec Alice. Vous retrouvez les dernières analyses du graphique : lisez-les, exportez-les en HTML ou en PDF, ou lancez une nouvelle analyse en précisant si besoin votre contexte.
- **Créer vos propres graphiques** : cliquez sur + Nouveau. Voir la fiche [2.5.18 Graphiques personnalisés](./graphiques-personnalises.md).

<figure>

![Un graphique ouvert, avec les tickets d’une période](/img/fiches/produit-graphiques/figure-15.png)

<figcaption>Figure 15 – Un graphique ouvert, avec les tickets d’une période</figcaption>
</figure>

## Bon à savoir

- FAP garde les 3 dernières analyses d’Alice de chaque graphique. Si Alice est désactivée pour votre instance, vous pouvez les lire mais pas en lancer de nouvelles.
- Une analyse d’Alice porte sur la période et les filtres du moment où elle a été lancée. FAP vous prévient s’ils diffèrent du graphique affiché.
- Le filtre Classe de service n’apparaît que si son champ est défini dans les réglages du produit.
- Un graphique personnalisé n’a ni mode Tableau, ni bouton Analyser avec Alice.
- Chaque graphique a sa propre fiche : à quoi il sert, comment le lire et les signaux à surveiller.

## Voir aussi

[2.4 Les tableaux de bord](./produit-tableaux-de-bord.md) · [2.5.18 Graphiques personnalisés](./graphiques-personnalises.md) · [2.9 Les réglages du produit — Réglages par défaut](./produit-reglages.md#reglages-par-defaut)
