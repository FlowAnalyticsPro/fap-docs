---
id: graphique-vieillissement
slug: /graphique-vieillissement
title: "2.5.10 Vieillissement"
sidebar_label: "2.5.10 Vieillissement"
sidebar_position: 5.10
guide_version: "8.1"
---

<!-- Brouillon rédigé avant les prises : ce qui est propre au graphique (forme, titres, mesure de l’âge, repères, réglages, survol, colonnes de la liste, export, rapport d’Alice) est à ajuster sur la prise FR. -->

## À quoi sert ce graphique {#a-quoi-sert-ce-graphique}

Le Vieillissement montre l’âge des tickets encore en cours : depuis combien de temps chacun est commencé sans être terminé. Il répond à une question simple : quels tickets faut-il débloquer ou finir en premier ?

Les autres graphiques du flux regardent le passé : le [Nuage de points du temps de flux](./graphique-nuage-points-temps-flux.md), le [Flux par étape](./graphique-flux-par-etape.md) et le [Flux d’efficience](./graphique-flux-efficience.md) ne comptent que les tickets terminés. Un ticket qui traîne n’y apparaît qu’à la fin, quand il est trop tard pour agir. Le Vieillissement le montre pendant qu’il est encore temps. Le Flux cumulé, lui, suit la quantité de travail en cours au fil du temps, sans donner l’âge de chaque ticket.

## Pour qui {#pour-qui}

- **Équipe, Scrum Master, coach agile** : repérer chaque jour, au Daily, les tickets qui vieillissent et décider qui aide à les finir.
- **Product Owner, responsable de livraison** : voir les tickets qui risquent de dépasser le délai habituel, et prévenir avant l’échéance.
- **Manager** : repérer les blocages et les dépendances qui demandent son aide.

## Comment y accéder {#comment-y-acceder}

En-tête du produit › Graphiques › Vieillissement.

## Ce que vous voyez {#ce-que-vous-voyez}

<!-- Figure 66 : le graphique, à monter depuis la prise. -->

| Élément | Ce qu’il montre |
| --- | --- |
| Le graphique <!-- forme, axes, repères et légende à relever sur la prise ; une partie par graphique s’il y en a plusieurs --> | L’âge des tickets en cours. |
| Le panneau Filtres | À gauche : les réglages du graphique, puis les filtres des tickets. La flèche ‹ replie le panneau. <!-- réglages à relever ; y a-t-il une Période ? --> |

## Ce que vous pouvez faire {#ce-que-vous-pouvez-faire}

Les actions communes à tous les graphiques (filtrer, afficher le tableau, demander une analyse à Alice) sont décrites dans [2.5 Les graphiques](./produit-graphiques.md). Les filtres des tickets fonctionnent comme pour l’[Histogramme du temps de flux](./graphique-histogramme-temps-flux.md#ce-que-vous-pouvez-faire). La liste des tickets et la fiche détaillée d’un ticket fonctionnent comme pour le [Suivi du débit](./graphique-suivi-debit.md#ce-que-vous-pouvez-faire). Propres à ce graphique :

<!-- À relever sur la prise : réglages propres, survol, sélection multiple, zoom, colonnes de la liste, export, plein écran. -->

- **Lister les tickets derrière une valeur** : cliquez sur un élément du graphique. La liste de ses tickets s’ouvre à droite.
- **Voir le détail d’un ticket** : cliquez sur un ticket de la liste. Sa fiche détaillée donne ses temps et son parcours étape par étape, qui montre où il est arrêté ; le bouton Ouvrir le ticket dans Jira l’ouvre dans Jira.

<!-- Figures : tickets sélectionnés, fiche d’un ticket. -->

## Comment le lire {#comment-le-lire}

Lisez le graphique en trois temps :

1. **Les plus vieux** : commencez par les tickets les plus âgés. Ce sont ceux qui ont le plus de chances de finir en retard, ou de ne jamais finir.
2. **La comparaison avec le passé** : rapprochez leur âge du temps de flux habituel des tickets terminés. Un ticket en cours déjà plus âgé que la plupart des tickets terminés est une exception à traiter, pas un ticket « presque fini ». <!-- Si le graphique affiche des centiles : les citer ici et renvoyer à la 2.5.4 pour leur lecture. -->
3. **L’endroit** : cherchez dans quelle étape les vieux tickets sont arrêtés. S’ils sont tous au même endroit, le problème est dans cette étape, pas dans les tickets. <!-- à garder selon la forme du graphique -->

L’âge ne dit pas pourquoi un ticket est encore en cours : il peut être bloqué, trop gros, en attente d’une réponse ou oublié. Le graphique dit de quels tickets parler ; l’équipe dit pourquoi.

## Cas d’usage {#cas-dusage}

| Situation | Ce que montre le graphique | Ce qu’on en conclut |
| --- | --- | --- |
| Le Daily passe en revue les personnes, pas le travail. | Quelques tickets nettement plus âgés que les autres. | Commencer par eux : que faut-il pour les finir aujourd’hui ? |
| Un ticket est annoncé « presque fini » depuis des semaines. | Son âge dépasse le temps de flux de la plupart des tickets terminés. | L’engagement est déjà compromis : le découper, demander de l’aide ou prévenir le demandeur. |
| L’équipe veut commencer un nouveau ticket. | Beaucoup de tickets en cours, dont plusieurs âgés. | Finir avant de commencer : limiter le travail en cours. |
| Les temps de flux récents sont bons, mais les demandeurs se plaignent. | Des tickets très âgés, absents des graphiques de tickets terminés. | Les tickets faciles passent devant : les anciens feront monter le temps de flux quand ils se termineront. |
| Des tickets restent en cours alors que personne n’y travaille. | Des âges très élevés, sans mouvement. | Décider : les reprendre, les remettre au backlog ou les fermer. |

## Signaux à surveiller {#signaux-a-surveiller}

| Signal | Ce qu’il peut indiquer |
| --- | --- |
| Un ticket bien plus âgé que les autres | Un blocage, une dépendance ou un ticket oublié. |
| Beaucoup de tickets plus âgés que le temps de flux habituel | Trop de travail en cours, un délai qui va se dégrader. |
| De vieux tickets arrêtés dans la même étape | Un goulot : revue, validation ou test qui ne suit pas. |
| Des âges qui montent d’une semaine à l’autre | Des tickets commencés plus vite qu’ils ne sont finis. |
| Des âges de plusieurs mois | Des tickets abandonnés, ou des statuts qui ne sont plus mis à jour dans Jira. |

## L’analyse d’Alice {#lanalyse-dalice}

Sur ce graphique, Alice analyse l’âge des tickets en cours. <!-- Parties du rapport, note éventuelle sur la période, figure et exemple réel : à relever sur la prise FR. -->

Le rapport se télécharge en HTML ou en PDF.

**Comment s’en servir.** Partez des tickets qu’Alice signale, puis confrontez-les au tableau [Signaux à surveiller](#signaux-a-surveiller). Ouvrez leur fiche pour voir où ils sont arrêtés, et décidez avec l’équipe de la prochaine action pour chacun.

## Bon à savoir {#bon-a-savoir}

- Seuls les tickets en cours sont comptés. Dès qu’un ticket est terminé, il quitte ce graphique et rejoint ceux des tickets terminés, comme le [Nuage de points du temps de flux](./graphique-nuage-points-temps-flux.md).
- L’âge d’un ticket n’est pas son temps de flux final : il augmente tant que le ticket n’est pas terminé.
<!-- Mesure de l’âge (depuis quelle étape, étape courante ou total) : à relever sur la prise. -->
- Les temps sont comptés en jours ouvrés, selon le calendrier du produit : voir [2.9 Les réglages du produit](./produit-reglages.md).
- Les valeurs proposées à l’ouverture du graphique viennent des réglages par défaut du produit : voir [2.9 Les réglages du produit — Réglages par défaut](./produit-reglages.md#reglages-par-defaut).
- La carte Vieillissement du tableau de bord donne l’âge moyen des tickets à faire ou en cours : voir [2.4 Les tableaux de bord](./produit-tableaux-de-bord.md). Sa valeur peut donc différer de ce que montre ce graphique.

## Voir aussi {#voir-aussi}

[2.5 Les graphiques](./produit-graphiques.md) · [2.5.4 Nuage de points du temps de flux](./graphique-nuage-points-temps-flux.md) · [2.5.8 Flux par étape](./graphique-flux-par-etape.md) · [2.5.9 Flux d’efficience](./graphique-flux-efficience.md) · [2.4 Les tableaux de bord](./produit-tableaux-de-bord.md) — carte Vieillissement · [2.6 La liste des tickets](./produit-liste-tickets.md) · [2.9 Les réglages du produit — Réglages par défaut](./produit-reglages.md#reglages-par-defaut)
