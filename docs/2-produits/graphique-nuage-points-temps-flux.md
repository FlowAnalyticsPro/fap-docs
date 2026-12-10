---
id: graphique-nuage-points-temps-flux
slug: /graphique-nuage-points-temps-flux
title: "2.5.4 Nuage de points du temps de flux"
sidebar_label: "2.5.4 Nuage de points du temps de flux"
sidebar_position: 5.04
guide_version: "8.1"
---

## À quoi sert ce graphique {#a-quoi-sert-ce-graphique}

Le Nuage de points du temps de flux place chaque ticket terminé à sa date de fin (axe horizontal) et à la hauteur de son temps de flux, en jours (axe vertical). Il répond à deux questions : quel délai peut-on annoncer sans trop de risque, et ce délai s’améliore-t-il ou se dégrade-t-il avec le temps ?

Contrairement à l’[Histogramme du temps de flux](./graphique-histogramme-temps-flux.md), qui montre la répartition des temps de flux, le nuage de points garde l’ordre dans le temps : on y voit quand chaque ticket a été terminé, et donc les tendances, les ruptures et les tickets longs à leur date.

## Pour qui {#pour-qui}

- **Product Owner, responsable de livraison** : annoncer un délai avec la probabilité de le tenir, et vérifier qu’il reste valable sur les dernières semaines.
- **Scrum Master, coach agile** : repérer les tickets anormalement longs, les dater, et en parler en rétrospective.
- **Manager** : voir l’effet d’un changement d’organisation ou de pratique sur les délais, à partir de sa date.

## Comment y accéder {#comment-y-acceder}

En-tête du produit › Graphiques › Nuage de points du temps de flux.

## Ce que vous voyez {#ce-que-vous-voyez}

| Élément | Ce qu’il montre |
| --- | --- |
| Les points | Un point par ticket terminé : sa date de fin en abscisse, son temps de flux en jours en ordonnée. Avec Grouper par, chaque groupe a sa couleur. |
| Les lignes 25 %, 50 %, 75 %, 85 % et 98 % | Les centiles du temps de flux, avec leur valeur en jours : 85 % des tickets ont été terminés en au plus la valeur de la ligne 85 %. |
| Les lignes LCL et UCL | Les limites de contrôle, basse et haute : la plage dans laquelle le temps de flux varie normalement. |
| Les lignes LNPL et UNPL | Les limites naturelles du processus, basse et haute. Un ticket au-delà mérite qu’on en cherche la cause. |
| La ligne Moyenne | Le temps de flux moyen, si l’option Moyenne est activée. |
| La légende | Chaque élément du graphique, avec sa valeur en jours pour les lignes. |
| La barre de navigation | Au-dessus du graphique, un aperçu de toute la période. |
| Sélection multiple | Au-dessus du graphique, l’interrupteur qui permet de lister les tickets de plusieurs points à la fois. |
| Le type de distribution | Sous le graphique, la forme de la distribution du temps de flux, qui indique si sa variabilité est maîtrisée. |
| Le panneau Filtres | À gauche : Période, Première étape, Dernière étape, Temps de blocage, Grouper par, puis les filtres des tickets et Moyenne. La flèche ‹ replie le panneau. |

## Ce que vous pouvez faire {#ce-que-vous-pouvez-faire}

Les actions communes à tous les graphiques (filtrer, afficher le tableau, demander une analyse à Alice) sont décrites dans [2.5 Les graphiques](./produit-graphiques.md). Les filtres sont ceux de l’[Histogramme du temps de flux](./graphique-histogramme-temps-flux.md#ce-que-vous-pouvez-faire) (Période, Première et Dernière étape, Temps de blocage, Grouper par, filtres des tickets, Moyenne). La liste des tickets et la fiche détaillée d’un ticket fonctionnent comme pour le [Suivi du débit](./graphique-suivi-debit.md#ce-que-vous-pouvez-faire). Propres à ce graphique :

- **Lire le détail d’un point** : survolez-le pour voir sa date de fin et son temps de flux.
- **Masquer un élément** : cliquez sur son nom dans la légende, par exemple un groupe de Grouper par ; cliquez de nouveau pour le réafficher.
- **Zoomer sur une partie de la période** : faites glisser les poignées de la barre de navigation.
- **Lister les tickets d’un point** : cliquez dessus. La liste s’ouvre à droite avec les tickets terminés ce jour-là avec ce temps de flux.
- **Voir le détail d’un ticket** : cliquez sur un ticket de la liste. Sa fiche détaillée donne ses temps, son efficience et son parcours étape par étape ; le bouton Ouvrir le ticket dans Jira l’ouvre dans Jira.
- **Lister les tickets de plusieurs points** : activez Sélection multiple, puis Maj + clic sur d’autres points.
- **Comprendre le type de distribution** : cliquez sur le ⓘ à côté. Une fenêtre en explique les impacts et les actions recommandées.
- **Exporter le graphique** : le bouton … l’exporte en image (Image) ou en données (Data), ou l’imprime (Imprimer) ; l’icône voisine l’affiche en plein écran.

## Comment le lire {#comment-le-lire}

Lisez le nuage en quatre temps :

1. **Les lignes** : la ligne 50 % donne le temps médian, la ligne 85 % un délai tenu par environ 85 % des tickets. C’est elle qu’on annonce, plutôt que la moyenne, tirée vers le haut par les tickets longs.
2. **La densité** : la plupart des points se tassent en bas du graphique. Plus cette bande est basse et étroite, plus les délais sont courts et prévisibles.
3. **Les points hauts** : un point isolé au-dessus de UNPL ou de UCL est un ticket qui a attendu, été bloqué ou été oublié. Sa position sur l’axe du temps dit quand il a été terminé : ouvrez-le.
4. **L’évolution** : suivez le nuage de gauche à droite. S’il monte ou s’étale, les délais se dégradent ; s’il descend ou se resserre, ils s’améliorent. Une rupture nette à une date correspond souvent à un changement dans l’équipe ou dans sa façon de travailler.

Des colonnes de points à une même date signalent plusieurs tickets terminés le même jour : une fin de sprint, une mise en production, ou une régularisation de tickets anciens.

## Cas d’usage {#cas-dusage}

| Situation | Ce que montre le graphique | Ce qu’on en conclut |
| --- | --- | --- |
| Un client demande sous quel délai sa demande sera traitée une fois commencée. | Une ligne 85 % à 20 jours, et des points récents répartis comme les anciens. | Annoncer 20 jours avec 85 % de confiance : le délai reste valable sur la période récente. |
| L’équipe a changé sa façon de travailler il y a deux mois. | Depuis cette date, les points sont nettement plus bas et plus resserrés. | Le changement raccourcit les délais : réduire la période à l’après-changement pour recalculer les lignes avant de revoir les engagements. |
| Quelques tickets très longs faussent les délais annoncés. | Une poignée de points au-dessus de UNPL, à des dates dispersées. | Des cas isolés : ouvrir ces points, chercher ce qui les a retenus et en parler en rétrospective. |
| Beaucoup de tickets anciens apparaissent terminés le même jour. | Une colonne de points hauts à une seule date. | Une régularisation, pas un vrai flux : l’exclure de la période ou des filtres avant de se fier aux centiles. |

## Signaux à surveiller {#signaux-a-surveiller}

| Signal | Ce qu’il peut indiquer |
| --- | --- |
| Un nuage qui monte avec le temps | Des tickets plus gros, plus d’attente, trop de travail en cours ou une capacité en baisse. |
| Un nuage qui s’étale avec le temps | Des délais de moins en moins prévisibles : tailles de tickets plus variées, attente irrégulière entre les étapes. |
| Des points isolés au-delà de UNPL ou de UCL | Un événement exceptionnel : blocage long, dépendance externe, ticket oublié. |
| Une colonne de points à une même date | Des tickets fermés en lot : fin de sprint, mise en production groupée, nettoyage du backlog. |
| Beaucoup de points à 0 jour | Des tickets mis à jour après coup ou fermés sans traverser le flux. |
| Deux bandes de points distinctes | Deux sortes de travail mêlées : deux types de tickets, deux équipes, ou un chemin rapide et un chemin lent. Grouper par aide à les séparer. |
| Une rupture nette à une date | Un changement dans l’équipe, dans le flux ou dans la façon de mettre à jour les tickets. |

## L’analyse d’Alice {#lanalyse-dalice}

Sur ce graphique, Alice produit un rapport en plusieurs parties : une synthèse, l’évolution des temps de flux dans le temps, les tickets atypiques, un délai à annoncer, les risques identifiés, des recommandations classées par priorité, des questions de rétrospective et les limites de l’analyse.

Le rapport se télécharge en HTML ou en PDF.

**Comment s’en servir.** Partez de la synthèse et du délai recommandé, puis confrontez l’évolution du nuage au tableau [Signaux à surveiller](#signaux-a-surveiller). Ouvrez les points atypiques pour voir leurs tickets, et décidez avec l’équipe s’il s’agit de cas isolés ou d’une tendance. Les questions de rétrospective sont un bon point de départ pour cette discussion.

## Bon à savoir {#bon-a-savoir}

- Le nuage de points garde l’ordre dans le temps, l’histogramme non. Pour lire la forme de la distribution des temps de flux, ouvrez l’[Histogramme du temps de flux](./graphique-histogramme-temps-flux.md).
- Seuls les tickets terminés sont comptés. Un ticket en cours depuis longtemps n’apparaît pas encore : suivez-le avec le Vieillissement.
- Les temps de flux sont comptés en jours ouvrés, selon le calendrier du produit : voir [2.9 Les réglages du produit](./produit-reglages.md).
- Plusieurs tickets terminés le même jour avec le même temps de flux forment un seul point : cliquez dessus pour les lister.
- Alice analyse au plus les 3 derniers mois : si la période du graphique est plus longue, une note le signale en tête du rapport. Ses chiffres peuvent donc différer des lignes du graphique.
- Les valeurs proposées à l’ouverture du graphique (période, étapes, filtres) viennent des réglages par défaut du produit : voir [2.9 Les réglages du produit — Réglages par défaut](./produit-reglages.md#reglages-par-defaut).

## Voir aussi {#voir-aussi}

[2.5 Les graphiques](./produit-graphiques.md) · [2.5.3 Histogramme du temps de flux](./graphique-histogramme-temps-flux.md) · [2.4 Les tableaux de bord](./produit-tableaux-de-bord.md) — carte Temps du flux · [2.6 La liste des tickets](./produit-liste-tickets.md) · [2.9 Les réglages du produit — Réglages par défaut](./produit-reglages.md#reglages-par-defaut)
