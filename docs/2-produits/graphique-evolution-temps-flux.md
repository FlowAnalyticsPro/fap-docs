---
id: graphique-evolution-temps-flux
slug: /graphique-evolution-temps-flux
title: "2.5.5 Évolution du temps de flux"
sidebar_label: "2.5.5 Évolution du temps de flux"
sidebar_position: 5.05
guide_version: "8.1"
---

## À quoi sert ce graphique {#a-quoi-sert-ce-graphique}

L’Évolution du temps de flux suit, mois par mois, la répartition du temps de flux des tickets terminés. Il répond à une question : l’équipe va-t-elle plus vite ou plus lentement qu’avant, et ses délais deviennent-ils plus ou moins prévisibles ?

Il se situe entre les deux autres graphiques du temps de flux : l’[Histogramme du temps de flux](./graphique-histogramme-temps-flux.md) montre la répartition sur toute la période, le [Nuage de points du temps de flux](./graphique-nuage-points-temps-flux.md) montre chaque ticket à sa date ; l’Évolution résume chaque mois en une boîte, pour voir la tendance d’un coup d’œil.

## Pour qui {#pour-qui}

- **Product Owner, responsable de livraison** : vérifier que le délai annoncé reste valable mois après mois.
- **Scrum Master, coach agile** : suivre l’effet des actions d’amélioration sur la médiane et sur la dispersion, et en parler en rétrospective.
- **Manager** : comparer les délais avant et après un changement d’organisation ou de pratique.

## Comment y accéder {#comment-y-acceder}

En-tête du produit › Graphiques › Évolution du temps de flux.

## Ce que vous voyez {#ce-que-vous-voyez}

| Élément | Ce qu’il montre |
| --- | --- |
| Les boîtes | Une boîte par mois (axe horizontal), sur le temps de flux en jours (axe vertical) des tickets terminés dans le mois. Le bas et le haut de la boîte sont le premier et le troisième quartile : la moitié des tickets du mois s’y trouve. |
| Le trait dans la boîte | La médiane du mois : la moitié des tickets a été terminée en ce temps ou moins. |
| Les moustaches | Le minimum et le maximum du mois, tickets atypiques compris. |
| La légende | Chaque élément du graphique. |
| Le type de distribution | Sous le graphique, la forme de la distribution du temps de flux, qui indique si sa variabilité est maîtrisée. |
| Le panneau Filtres | À gauche : Période, Première étape, Dernière étape, Temps de blocage, puis les filtres des tickets. La flèche ‹ replie le panneau. |

## Ce que vous pouvez faire {#ce-que-vous-pouvez-faire}

Les actions communes à tous les graphiques (filtrer, afficher le tableau, demander une analyse à Alice) sont décrites dans [2.5 Les graphiques](./produit-graphiques.md). Période, Première et Dernière étape, Temps de blocage et les filtres des tickets fonctionnent comme pour l’[Histogramme du temps de flux](./graphique-histogramme-temps-flux.md#ce-que-vous-pouvez-faire). La liste des tickets et la fiche détaillée d’un ticket fonctionnent comme pour le [Suivi du débit](./graphique-suivi-debit.md#ce-que-vous-pouvez-faire). Propres à ce graphique :

- **Lire le détail d’un mois** : survolez sa boîte pour voir le minimum, le premier quartile, la médiane, le troisième quartile et le maximum, en jours.
- **Lister les tickets d’un mois** : cliquez sur sa boîte. La liste s’ouvre à droite avec les tickets terminés dans le mois.
- **Voir le détail d’un ticket** : cliquez sur un ticket de la liste. Sa fiche détaillée donne ses temps, son efficience et son parcours étape par étape ; le bouton Ouvrir le ticket dans Jira l’ouvre dans Jira.
- **Voir ce que coûtent les blocages** : passez Temps de blocage sur Exclu et comparez les boîtes à celles du temps total.
- **Comprendre le type de distribution** : cliquez sur le ⓘ à côté. Une fenêtre en explique les impacts et les actions recommandées.
- **Exporter le graphique** : le bouton … l’exporte en image (Image) ou en données (Data), ou l’imprime (Imprimer) ; l’icône voisine l’affiche en plein écran.

## Comment le lire {#comment-le-lire}

Lisez le graphique en trois temps :

1. **La médiane** : suivez le trait des boîtes de gauche à droite. Il donne la tendance du temps de flux habituel : s’il monte, l’équipe va plus lentement ; s’il descend, plus vite.
2. **La hauteur des boîtes** : l’écart entre le premier et le troisième quartile mesure la variabilité. Plus la boîte est basse et étroite, plus les délais sont courts et prévisibles.
3. **Les moustaches et les mois atypiques** : une moustache très haute signale au moins un ticket très long ce mois-là ; un mois très différent des autres invite à chercher ce qui s’est passé. Ouvrez-le pour voir ses tickets.

Tenez compte du nombre de tickets de chaque mois : une boîte construite sur trois tickets dit peu de chose.

## Cas d’usage {#cas-dusage}

| Situation | Ce que montre le graphique | Ce qu’on en conclut |
| --- | --- | --- |
| L’équipe a limité son travail en cours il y a trois mois. | Depuis, les médianes baissent et les boîtes se resserrent. | L’action porte ses fruits : la poursuivre, et réduire la période à l’après-changement avant de revoir les délais annoncés. |
| Un client trouve que l’équipe livre de plus en plus lentement. | Des médianes stables, mais des moustaches de plus en plus hautes. | Le temps habituel ne bouge pas ; quelques tickets très longs dégradent l’impression d’ensemble : ouvrir ces mois et traiter ces tickets. |
| Les délais semblent varier beaucoup d’un mois à l’autre. | Des boîtes de hauteurs très différentes, certaines bâties sur peu de tickets. | Une partie de l’écart vient du faible nombre de tickets : élargir la période ou regrouper les types de tickets avant de conclure. |
| Un mois sort nettement du lot. | Une boîte bien plus haute que les autres. | Un événement ponctuel (congés, incident, régularisation de tickets anciens) : ouvrir le mois pour en trouver la cause. |

## Signaux à surveiller {#signaux-a-surveiller}

| Signal | Ce qu’il peut indiquer |
| --- | --- |
| Une médiane qui monte plusieurs mois de suite | Un temps de flux qui se dégrade : tickets plus gros, plus d’attente, trop de travail en cours. |
| Des boîtes qui s’allongent | Des délais de moins en moins prévisibles. |
| Des moustaches très hautes | Quelques tickets très longs : blocage, dépendance externe, ticket oublié ou régularisé. |
| Un mois très différent des autres | Un événement ponctuel : congés, incident, changement d’organisation, régularisation. |
| Une médiane proche de zéro | Des tickets fermés sans traverser le flux, ou des étapes mal choisies. |
| Des boîtes très écrasées vers le bas avec de longues moustaches | Une majorité de tickets rapides et une traîne de tickets longs : un travail de natures différentes, à séparer par les filtres. |

## L’analyse d’Alice {#lanalyse-dalice}

Sur ce graphique, Alice produit un rapport en plusieurs parties : une synthèse, l’évolution de la médiane et de la dispersion mois par mois, les mois atypiques, les risques identifiés, des recommandations classées par priorité, des questions de rétrospective et les limites de l’analyse.

Le rapport se télécharge en HTML ou en PDF.

**Comment s’en servir.** Partez de la synthèse, puis confrontez l’évolution de la médiane et de la dispersion au tableau [Signaux à surveiller](#signaux-a-surveiller). Ouvrez les mois cités pour voir leurs tickets, et décidez avec l’équipe s’il s’agit d’un événement ponctuel ou d’une tendance. Les questions de rétrospective sont un bon point de départ pour cette discussion.

## Bon à savoir {#bon-a-savoir}

- Chaque boîte résume un mois : pour voir les tickets un par un et leur date, ouvrez le [Nuage de points du temps de flux](./graphique-nuage-points-temps-flux.md) ; pour la forme de la distribution sur toute la période, l’[Histogramme du temps de flux](./graphique-histogramme-temps-flux.md).
- Seuls les tickets terminés sont comptés, dans le mois de leur fin. Un ticket en cours depuis longtemps n’apparaît pas encore : suivez-le avec le Vieillissement.
- Les temps de flux sont comptés en jours ouvrés, selon le calendrier du produit : voir [2.9 Les réglages du produit](./produit-reglages.md).
- Alice analyse au plus les 3 derniers mois : si la période du graphique est plus longue, une note le signale en tête du rapport.
- Les valeurs proposées à l’ouverture du graphique (période, étapes, filtres) viennent des réglages par défaut du produit : voir [2.9 Les réglages du produit — Réglages par défaut](./produit-reglages.md#reglages-par-defaut).

## Voir aussi {#voir-aussi}

[2.5 Les graphiques](./produit-graphiques.md) · [2.5.3 Histogramme du temps de flux](./graphique-histogramme-temps-flux.md) · [2.5.4 Nuage de points du temps de flux](./graphique-nuage-points-temps-flux.md) · [2.4 Les tableaux de bord](./produit-tableaux-de-bord.md) · [2.9 Les réglages du produit — Réglages par défaut](./produit-reglages.md#reglages-par-defaut)
