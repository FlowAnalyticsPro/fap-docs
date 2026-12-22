---
id: graphique-flux-efficience
slug: /graphique-flux-efficience
title: "2.5.9 Flux d’efficience"
sidebar_label: "2.5.9 Flux d’efficience"
sidebar_position: 5.09
guide_version: "8.1"
---

<!-- Brouillon rédigé avant les prises : ce qui est propre au graphique (nombre de graphiques et titres, éléments, réglages, survol, export, rapport d’Alice) est à ajuster sur la prise FR. -->

## À quoi sert ce graphique {#a-quoi-sert-ce-graphique}

Le Flux d’efficience montre l’efficience des tickets terminés sur la période, c’est-à-dire la part de leur temps passée dans des étapes de travail actif plutôt qu’en attente. Une efficience de 40 % signifie qu’un ticket a été en travail 40 % du temps et a attendu le reste. Il répond à une question simple : nos délais viennent-ils du travail ou de l’attente ?

Il complète les autres graphiques du flux : l’[Histogramme du temps de flux](./graphique-histogramme-temps-flux.md) et le [Nuage de points du temps de flux](./graphique-nuage-points-temps-flux.md) montrent combien de temps prennent les tickets, sans dire de quoi ce temps est fait. Le Flux d’efficience en donne la part active. Le [Flux par étape](./graphique-flux-par-etape.md) montre ensuite dans quelles étapes se trouve l’attente. Le Vieillissement, lui, porte sur les tickets encore en cours.

## Pour qui {#pour-qui}

- **Scrum Master, coach agile** : montrer à l’équipe la place de l’attente dans ses délais, et en parler en rétrospective.
- **Product Owner, responsable de livraison** : savoir si réduire les délais passe par moins d’attente ou par des tickets plus petits.
- **Manager** : agir sur les passages de relais, les validations et les dépendances, puis vérifier l’effet de ces actions.

## Comment y accéder {#comment-y-acceder}

En-tête du produit › Graphiques › Flux d’efficience.

## Ce que vous voyez {#ce-que-vous-voyez}

<!-- Figure 61 : le graphique, à monter depuis la prise. -->

| Élément | Ce qu’il montre |
| --- | --- |
| Le graphique <!-- forme, axes, repères et légende à relever sur la prise ; une partie par graphique s’il y en a plusieurs --> | L’efficience des tickets terminés sur la période, en pourcentage. |
| Le panneau Filtres | À gauche : la période et les réglages du graphique, puis les filtres des tickets. La flèche ‹ replie le panneau. <!-- réglages à relever sur la prise --> |

## Ce que vous pouvez faire {#ce-que-vous-pouvez-faire}

Les actions communes à tous les graphiques (filtrer, afficher le tableau, demander une analyse à Alice) sont décrites dans [2.5 Les graphiques](./produit-graphiques.md). La période et les filtres des tickets fonctionnent comme pour l’[Histogramme du temps de flux](./graphique-histogramme-temps-flux.md#ce-que-vous-pouvez-faire). La liste des tickets et la fiche détaillée d’un ticket fonctionnent comme pour le [Suivi du débit](./graphique-suivi-debit.md#ce-que-vous-pouvez-faire). Propres à ce graphique :

<!-- À relever sur la prise : réglages propres, survol, sélection multiple, zoom, export, plein écran. -->

- **Lister les tickets derrière une valeur** : cliquez sur un élément du graphique. La liste de ses tickets s’ouvre à droite.
- **Voir le détail d’un ticket** : cliquez sur un ticket de la liste. Sa fiche détaillée donne ses temps, son efficience, son temps de blocage et son parcours étape par étape, qui montre où il a attendu ; les flèches passent au ticket précédent ou suivant, et le bouton Ouvrir le ticket dans Jira l’ouvre dans Jira.

<!-- Figures : tickets sélectionnés, fiche d’un ticket. -->

## Comment le lire {#comment-le-lire}

Lisez le graphique en trois temps :

1. **Le niveau** : une efficience basse signifie que les tickets passent plus de temps à attendre qu’à être travaillés. Le premier levier est alors l’attente, pas la vitesse de travail.
2. **La dispersion** : des tickets d’efficience proche suivent un parcours comparable. Des efficiences très différentes signalent que certains attendent beaucoup et d’autres presque pas : ouvrez les moins efficients.
3. **La vraisemblance** : une efficience très haute avec des délais longs doit faire douter. L’attente est probablement cachée dans des étapes déclarées actives.

Lisez toujours l’efficience avec le temps de flux : un ticket court peut avoir une efficience basse sans que ce soit un problème, un ticket très long peut avoir une efficience haute. Tenez compte aussi du nombre de tickets : sur quelques tickets, l’efficience dit peu de chose.

## Cas d’usage {#cas-dusage}

| Situation | Ce que montre le graphique | Ce qu’on en conclut |
| --- | --- | --- |
| Les délais sont longs et l’équipe pense manquer de bras. | L’efficience de la plupart des tickets est basse. | Les tickets attendent plus qu’ils ne sont travaillés : réduire l’attente avant d’ajouter de la capacité. |
| Les délais sont longs, mais l’équipe ne voit pas d’attente. | L’efficience est très haute. | L’attente est cachée dans des étapes actives, ou les tickets sont trop gros : ouvrir le Flux par étape et revoir le réglage des étapes. |
| Quelques tickets ont pris beaucoup de retard. | Ces tickets ont une efficience nettement plus basse que les autres. | Ils ont attendu : chercher où, dans leur parcours étape par étape. |
| L’équipe a limité son travail en cours. | D’une période à l’autre, l’efficience monte. | Les tickets attendent moins : l’action porte ses fruits ; le confirmer sur le temps de flux. |

## Signaux à surveiller {#signaux-a-surveiller}

| Signal | Ce qu’il peut indiquer |
| --- | --- |
| Une efficience basse sur la plupart des tickets | Trop de travail en cours, des files d’attente entre les étapes. |
| Une efficience proche de 100 % sur presque tous les tickets | Des étapes d’attente absentes du flux ou déclarées actives : une mesure trop flatteuse. |
| Des tickets à 0 % | Des tickets qui ne sont passés par aucune étape active : étapes sautées, ou tickets fermés sans travail. |
| Des efficiences très différentes d’un ticket à l’autre | Un parcours irrégulier : urgences qui passent devant, tickets mis de côté. |
| Une efficience qui baisse d’une période à l’autre | De l’attente qui s’installe : validations plus lentes, dépendances, priorités qui changent. |

## L’analyse d’Alice {#lanalyse-dalice}

<!-- Parties du rapport, note éventuelle sur les 3 derniers mois, exemple réel et figure : à relever sur la prise FR. -->

Sur ce graphique, Alice analyse l’efficience des tickets terminés sur la période, dans un rapport en plusieurs parties.

Le rapport se télécharge en HTML ou en PDF.

**Comment s’en servir.** Partez de la synthèse, puis confrontez ce qu’Alice dit de l’efficience au tableau [Signaux à surveiller](#signaux-a-surveiller). Ouvrez les tickets les moins efficients pour voir où ils ont attendu, et décidez avec l’équipe de l’attente à réduire en premier.

## Bon à savoir {#bon-a-savoir}

- L’efficience dépend du réglage des étapes : pour chaque étape en cours, un interrupteur indique si elle est du travail actif ou de l’attente. Voir [2.9 Les réglages du produit](./produit-reglages.md).
- Une attente qui se passe dans une étape active (un ticket en revue que personne ne regarde) compte comme du travail. L’efficience réelle est alors plus basse que celle affichée.
- Une efficience basse n’est pas une faute de l’équipe : elle montre que le travail attend entre deux étapes. Viser 100 % n’a pas de sens ; suivez plutôt sa progression.
- Seuls les tickets terminés sur la période sont comptés. Un ticket en cours depuis longtemps n’apparaît pas encore : suivez-le avec le Vieillissement.
- Les temps sont comptés en jours ouvrés, selon le calendrier du produit : voir [2.9 Les réglages du produit](./produit-reglages.md).
- Les valeurs proposées à l’ouverture du graphique (période, filtres) viennent des réglages par défaut du produit : voir [2.9 Les réglages du produit — Réglages par défaut](./produit-reglages.md#reglages-par-defaut).

## Voir aussi {#voir-aussi}

[2.5 Les graphiques](./produit-graphiques.md) · [2.5.3 Histogramme du temps de flux](./graphique-histogramme-temps-flux.md) · [2.5.4 Nuage de points du temps de flux](./graphique-nuage-points-temps-flux.md) · [2.5.8 Flux par étape](./graphique-flux-par-etape.md) · [2.4 Les tableaux de bord](./produit-tableaux-de-bord.md) — carte Efficience · [2.6 La liste des tickets](./produit-liste-tickets.md) · [2.9 Les réglages du produit — Réglages par défaut](./produit-reglages.md#reglages-par-defaut)
