---
id: graphique-flux-par-etape
slug: /graphique-flux-par-etape
title: "2.5.8 Flux par étape"
sidebar_label: "2.5.8 Flux par étape"
sidebar_position: 5.08
guide_version: "8.1"
---

<!-- Brouillon rédigé avant les prises : ce qui est propre au graphique (titres des deux graphiques, éléments, réglages, survol, rapport d’Alice) est à ajuster sur la prise FR. -->

## À quoi sert ce graphique {#a-quoi-sert-ce-graphique}

Le Flux par étape découpe le temps de flux des tickets terminés sur la période selon les étapes du flux : il montre combien de temps les tickets passent dans chaque étape. Il répond à une question simple : où le temps se perd-il ?

Il complète les autres graphiques du temps de flux : l’[Histogramme du temps de flux](./graphique-histogramme-temps-flux.md) et le [Nuage de points du temps de flux](./graphique-nuage-points-temps-flux.md) montrent le temps de flux de bout en bout, ticket par ticket ; la [Tendance du temps de flux](./graphique-tendance-temps-flux.md) suit son évolution cycle après cycle. Le Flux par étape ouvre ce temps de flux pour montrer la part de chaque étape, et donc l’étape à traiter en priorité. Le Flux d’efficience, lui, distingue le temps de travail actif du temps d’attente.

## Pour qui {#pour-qui}

- **Scrum Master, coach agile** : repérer l’étape qui ralentit le flux et en parler avec l’équipe en rétrospective.
- **Product Owner, responsable de livraison** : comprendre ce qui fait les délais annoncés, et sur quelle étape agir pour les réduire.
- **Manager** : voir où se concentre l’attente entre les équipes ou les activités, et vérifier l’effet d’un changement d’organisation sur une étape.

## Comment y accéder {#comment-y-acceder}

En-tête du produit › Graphiques › Flux par étape.

## Ce que vous voyez {#ce-que-vous-voyez}

<!-- Figures 54 et 55 : une figure par graphique, à monter depuis la prise. -->

| Élément | Ce qu’il montre |
| --- | --- |
| **Premier graphique** <!-- titre à relever sur la prise --> | Le temps passé dans chaque étape du flux par les tickets terminés sur la période. |
| **Second graphique** <!-- titre à relever sur la prise --> | <!-- à relever sur la prise --> |
| Sélection multiple | Au-dessus du graphique, l’interrupteur qui permet de lister les tickets de plusieurs éléments à la fois. |
| Le panneau Filtres | À gauche : Période, Première étape, Dernière étape, Temps de blocage, puis les filtres des tickets. La flèche ‹ replie le panneau. |

## Ce que vous pouvez faire {#ce-que-vous-pouvez-faire}

Les actions communes à tous les graphiques (filtrer, afficher le tableau, demander une analyse à Alice) sont décrites dans [2.5 Les graphiques](./produit-graphiques.md). Période, Première et Dernière étape, Temps de blocage et les filtres des tickets fonctionnent comme pour l’[Histogramme du temps de flux](./graphique-histogramme-temps-flux.md#ce-que-vous-pouvez-faire). La liste des tickets et la fiche détaillée d’un ticket fonctionnent comme pour le [Suivi du débit](./graphique-suivi-debit.md#ce-que-vous-pouvez-faire). Propres à ce graphique :

- **Lire le détail d’une étape** : survolez-la pour voir ses valeurs.
- **Lister les tickets d’une étape** : cliquez dessus. La liste s’ouvre à droite ; Colonnes y ajoute d’autres colonnes, et un bouton la détache dans une fenêtre que vous pouvez déplacer.
- **Voir le détail d’un ticket** : cliquez sur un ticket de la liste. Sa fiche détaillée donne ses temps, son efficience, son temps de blocage et son parcours étape par étape ; les flèches passent au ticket précédent ou suivant, et le bouton Ouvrir le ticket dans Jira l’ouvre dans Jira.
- **Lister les tickets de plusieurs éléments** : activez Sélection multiple, puis Maj + clic sur d’autres éléments.
- **Exporter le graphique** : le bouton … <!-- options à relever sur la prise -->.

<!-- Figures : tickets sélectionnés, fiche d’un ticket. -->

## Comment le lire {#comment-le-lire}

Lisez le graphique en trois temps :

1. **L’étape la plus longue** : c’est elle qui pèse le plus dans le temps de flux. La réduire raccourcit d’abord les délais.
2. **Les étapes d’attente** : une étape où l’on attend (à faire, prêt pour la suite, en attente de validation) qui prend une grande part du temps signale un problème de file d’attente plutôt que de capacité.
3. **La dispersion dans une étape** : une étape où certains tickets restent bien plus longtemps que les autres est imprévisible ; ouvrez ses tickets pour comprendre pourquoi.

Tenez compte du nombre de tickets : sur quelques tickets, la part de chaque étape dit peu de chose.

## Cas d’usage {#cas-dusage}

| Situation | Ce que montre le graphique | Ce qu’on en conclut |
| --- | --- | --- |
| Les délais s’allongent sans raison apparente. | Une étape prend nettement plus de temps que les autres. | Cette étape est le goulot : y limiter le travail en cours et y concentrer l’aide de l’équipe. |
| L’équipe pense manquer de développeurs. | Le temps se concentre dans une étape d’attente, avant ou après le développement. | Le problème vient de l’attente, pas de la capacité : revoir le passage de relais entre les étapes. |
| On veut savoir si les blocages font les délais. | Avec Temps de blocage sur Exclu, le temps d’une étape baisse nettement. | Les blocages se concentrent dans cette étape : en chercher la cause (dépendance, validation externe). |
| Une action d’amélioration a été menée sur une étape. | Sur deux périodes comparées, le temps de cette étape a baissé. | L’action a eu l’effet voulu ; vérifier qu’une autre étape n’a pas pris le relais. |

## Signaux à surveiller {#signaux-a-surveiller}

| Signal | Ce qu’il peut indiquer |
| --- | --- |
| Une étape qui concentre la plus grande part du temps de flux | Un goulot : trop de travail en cours, une compétence rare, une dépendance externe. |
| Une étape d’attente plus longue que les étapes de travail | Des files d’attente entre les étapes : passages de relais, validations, priorités qui changent. |
| Une étape où quelques tickets restent très longtemps | Une étape imprévisible : blocages, tickets oubliés, tickets trop gros. |
| Une étape dont le temps baisse nettement hors blocage | Des blocages concentrés sur cette étape. |
| Une étape que beaucoup de tickets sautent | Un flux qui ne reflète pas la pratique réelle de l’équipe. |

## L’analyse d’Alice {#lanalyse-dalice}

<!-- Parties du rapport, exemple réel et figure : à relever sur la prise FR (le rapport porte-t-il sur un graphique ou sur les deux ?). -->

Sur ce graphique, Alice produit un rapport en plusieurs parties, qui reprend en tête la période, le flux mesuré, les types de tickets et les filtres du graphique.

Le rapport se télécharge en HTML ou en PDF.

**Comment s’en servir.** Partez de la synthèse, puis confrontez ce qu’Alice dit des étapes au tableau [Signaux à surveiller](#signaux-a-surveiller). Ouvrez l’étape qu’elle désigne pour voir ses tickets, et décidez avec l’équipe de l’action à mener sur cette étape.

## Bon à savoir {#bon-a-savoir}

- Seuls les tickets terminés sur la période sont comptés. Un ticket en cours depuis longtemps n’apparaît pas encore : suivez-le avec le Vieillissement.
- Avec Temps de blocage sur Exclu, le temps de flux hors blocage est une projection : il n’alimente ni le niveau de service attendu, ni la prévision, ni les cartes du tableau de bord.
- Les temps sont comptés en jours ouvrés, selon le calendrier du produit : voir [2.9 Les réglages du produit](./produit-reglages.md).
- Les valeurs proposées à l’ouverture du graphique (période, étapes, filtres) viennent des réglages par défaut du produit : voir [2.9 Les réglages du produit — Réglages par défaut](./produit-reglages.md#reglages-par-defaut).

## Voir aussi {#voir-aussi}

[2.5 Les graphiques](./produit-graphiques.md) · [2.5.3 Histogramme du temps de flux](./graphique-histogramme-temps-flux.md) · [2.5.4 Nuage de points du temps de flux](./graphique-nuage-points-temps-flux.md) · [2.5.7 Tendance du temps de flux](./graphique-tendance-temps-flux.md) · [2.6 La liste des tickets](./produit-liste-tickets.md) · [2.9 Les réglages du produit — Réglages par défaut](./produit-reglages.md#reglages-par-defaut)
