---
id: graphique-nuage-points-temps-flux
slug: /graphique-nuage-points-temps-flux
title: "2.5.4 Nuage de points du temps de flux"
sidebar_label: "2.5.4 Nuage de points du temps de flux"
sidebar_position: 5.04
guide_version: "8.1"
video: VphneFhuN7g
---

## À quoi sert ce graphique {#a-quoi-sert-ce-graphique}

Le Nuage de points du temps de flux montre, ticket par ticket, le temps de flux de chaque ticket terminé, à sa date de fin. Il répond à deux questions : le temps de flux est-il stable dans le temps, et quels tickets sortent de la norme ?

Contrairement à l’[Histogramme du temps de flux](./graphique-histogramme-temps-flux.md), qui montre la répartition des temps de flux, le nuage de points garde l’ordre dans le temps : on y voit quand chaque ticket a été terminé, et donc les tendances, les livraisons par lots et les tickets longs à leur date.

## Pour qui {#pour-qui}

- **Product Owner, responsable de livraison** : annoncer un délai avec la probabilité de le tenir, et vérifier qu’il reste valable sur les dernières semaines.
- **Scrum Master, coach agile** : repérer les tickets hors norme, les dater, voir ce que les blocages leur ont coûté, et en parler en rétrospective.
- **Manager** : voir l’effet d’un changement d’organisation ou de pratique sur les délais, à partir de sa date.

## Comment y accéder {#comment-y-acceder}

En-tête du produit › Graphiques › Nuage de points du temps de flux.

## Ce que vous voyez {#ce-que-vous-voyez}

<figure>

![Le Nuage de points du temps de flux hors blocage, avec les tickets bloqués en rouge et le détail d’un point](/img/fiches/graphique-nuage-points-temps-flux/figure-38.png)

<figcaption>Figure 38 – Le Nuage de points du temps de flux, hors blocage</figcaption>
</figure>

| Élément | Ce qu’il montre |
| --- | --- |
| Les points | Un point par ticket terminé : sa date de fin en abscisse, son temps de flux en jours en ordonnée. Un point plein représente un seul ticket, un cercle plusieurs tickets terminés le même jour avec le même temps de flux. L’axe vertical prend le nom du temps mesuré, par exemple le temps de cycle. |
| Les tickets bloqués | En rouge, si l’option Distinguer les tickets bloqués est activée : les tickets restés bloqués au moins une demi-journée dans le flux. |
| Les lignes 25 %, 50 %, 75 %, 85 % et 98 % | Les centiles du temps de flux, avec leur valeur en jours : 85 % des tickets ont été terminés en au plus la valeur de la ligne 85 %. |
| Les lignes LCL et UCL | Les limites de contrôle, basse et haute : la plage dans laquelle le temps de flux varie normalement. |
| Les lignes LNPL et UNPL | Les limites naturelles du processus, basse et haute. Un ticket au-delà mérite qu’on en cherche la cause. |
| La ligne Moyenne et la courbe Moyenne glissante | Le temps de flux moyen, et sa moyenne glissante sur le nombre de jours choisi, si ces options sont activées. |
| La légende | Chaque élément du graphique, avec sa valeur en jours pour les lignes. |
| La barre de navigation | Au-dessus du graphique, un aperçu de toute la période. |
| Sélection multiple | Au-dessus du graphique, l’interrupteur qui permet de lister les tickets de plusieurs points à la fois. |
| Le type de distribution | Sous le graphique, la forme de la distribution du temps de flux, qui indique si sa variabilité est maîtrisée. |
| Le panneau Filtres | À gauche : Période, Première étape, Dernière étape, Temps de blocage, puis les filtres des tickets, Moyenne, Moyenne glissante et Distinguer les tickets bloqués. La flèche ‹ replie le panneau. |

## Ce que vous pouvez faire {#ce-que-vous-pouvez-faire}

Les actions communes à tous les graphiques (filtrer, afficher le tableau, demander une analyse à Alice) sont décrites dans [2.5 Les graphiques](./produit-graphiques.md). Période, Première et Dernière étape, Temps de blocage et les filtres des tickets fonctionnent comme pour l’[Histogramme du temps de flux](./graphique-histogramme-temps-flux.md#ce-que-vous-pouvez-faire) ; ce graphique n’a pas de Grouper par. La liste des tickets et la fiche détaillée d’un ticket fonctionnent comme pour le [Suivi du débit](./graphique-suivi-debit.md#ce-que-vous-pouvez-faire). Propres à ce graphique :

- **Voir ce que coûtent les blocages** : avec Temps de blocage sur Exclu, le titre porte la mention Hors blocage et un bandeau indique combien de tickets descendent, la nouvelle valeur de la ligne 85 % et les plus gros écarts. Un cercle gris, relié à chaque point, montre sa position en temps total.
- **Distinguer les tickets bloqués** : activez l’option pour colorer en rouge les tickets restés bloqués dans le flux.
- **Afficher la moyenne** : activez Moyenne pour la ligne du temps de flux moyen, et Moyenne glissante pour la courbe de la moyenne glissante, en choisissant son nombre de jours.
- **Lire le détail d’un point** : survolez-le pour voir sa date, son temps de flux et son ticket, et, s’il a été bloqué, la durée du blocage.
- **Zoomer sur une partie de la période** : faites glisser la souris sur le graphique pour sélectionner des dates ; le bouton − revient à toute la période.
- **Lister les tickets d’un point** : cliquez dessus. La liste s’ouvre à droite, sous la date et le temps de flux du point. Elle donne pour chaque ticket son temps de flux, sa date de fin, son temps bloqué dans le flux et son temps hors blocage ; Colonnes en ajoute d’autres.
- **Voir le détail d’un ticket** : cliquez sur un ticket de la liste. Sa fiche détaillée donne ses temps, son efficience, son temps de blocage et son parcours étape par étape ; les flèches passent au ticket précédent ou suivant, et le bouton Ouvrir le ticket dans Jira l’ouvre dans Jira.
- **Lister les tickets de plusieurs points** : activez Sélection multiple, puis Maj + clic sur d’autres points. La liste indique le nombre de points sélectionnés et regroupe les tickets par point.
- **Comprendre le type de distribution** : cliquez sur le ⓘ à côté. Une fenêtre en explique les impacts et les actions recommandées.
- **Exporter le graphique** : le bouton … l’exporte en image (PNG, JPG, SVG ou PDF) ou en données (Data), ou l’imprime (Imprimer) ; l’icône voisine l’affiche en plein écran.

<figure>

![Les tickets de quatre points sélectionnés](/img/fiches/graphique-nuage-points-temps-flux/figure-39.png)

<figcaption>Figure 39 – Les tickets de quatre points sélectionnés</figcaption>
</figure>

<figure>

![La fiche détaillée d’un ticket, avec l’infobulle du bouton Ouvrir le ticket dans Jira](/img/fiches/graphique-nuage-points-temps-flux/figure-40.png)

<figcaption>Figure 40 – La fiche détaillée d’un ticket</figcaption>
</figure>

## Comment le lire {#comment-le-lire}

Lisez le nuage en quatre temps :

1. **Sous la ligne 85 %** : ces points sont le fonctionnement habituel de l’équipe. La ligne 85 % donne le délai qu’on peut annoncer avec une bonne confiance, plutôt que la moyenne, tirée vers le haut par les tickets longs.
2. **Au-dessus** : ce sont les exceptions, celles qu’il faut comprendre. Un point au-delà de UNPL ou de UCL est un ticket qui a attendu, été bloqué ou été oublié ; sa position sur l’axe du temps dit quand il a été terminé. Ouvrez-le.
3. **Les colonnes de points** : plusieurs tickets terminés à la même date, avec des temps très différents, signalent une livraison par lots : fin de sprint, mise en production groupée ou régularisation de tickets anciens.
4. **L’évolution** : suivez le nuage et la moyenne glissante de gauche à droite. Si le nuage se ressemble d’un mois à l’autre, le passé est un bon guide pour prévoir l’avenir ; s’il monte ou s’étale, les délais se dégradent.

Pour savoir ce que pèsent les blocages, passez Temps de blocage sur Exclu : plus le point descend loin de son cercle gris, plus le ticket a perdu de temps bloqué.

## Cas d’usage {#cas-dusage}

| Situation | Ce que montre le graphique | Ce qu’on en conclut |
| --- | --- | --- |
| Un client demande sous quel délai sa demande sera traitée une fois commencée. | Une ligne 85 % à 20 jours, et des points récents répartis comme les anciens. | Annoncer 20 jours avec 85 % de confiance : le délai reste valable sur la période récente. |
| L’équipe a changé sa façon de travailler il y a deux mois. | Depuis cette date, les points sont plus bas et la moyenne glissante a baissé. | Le changement raccourcit les délais : réduire la période à l’après-changement pour recalculer les lignes avant de revoir les engagements. |
| Les tickets longs sont presque tous rouges. | Avec Temps de blocage sur Exclu, ils descendent loin de leur cercle gris et la ligne 85 % baisse nettement. | Les blocages font les délais : les traiter raccourcira plus les délais que d’accélérer le travail lui-même. |
| Beaucoup de tickets sont terminés le même jour. | Des colonnes de points à quelques dates, avec des temps de 0 jour à plusieurs mois. | Une livraison par lots ou une régularisation : ouvrir ces points et voir avec l’équipe comment elle clôt ses tickets. |

## Signaux à surveiller {#signaux-a-surveiller}

| Signal | Ce qu’il peut indiquer |
| --- | --- |
| Des points isolés très hauts | Un événement exceptionnel : blocage long, dépendance externe, ticket oublié. Survolez-les pour voir le ticket, puis cherchez la cause. |
| Une moyenne glissante qui monte | Un temps de flux qui se dégrade : tickets plus gros, plus d’attente, trop de travail en cours. |
| Des tickets terminés par paquets à la même date | Un travail livré par lots, ce qui allonge les délais, ou des tickets fermés après coup. |
| Un nuage qui s’étale avec le temps | Des délais de moins en moins prévisibles. |
| Beaucoup de points à 0 jour | Des tickets fermés sans traverser le flux. |
| Beaucoup de points rouges au-dessus de la ligne 85 % | Des délais faits surtout de blocages. |
| Une rupture nette à une date | Un changement dans l’équipe, dans le flux ou dans la façon de mettre à jour les tickets. |

## L’analyse d’Alice {#lanalyse-dalice}

Sur ce graphique, Alice produit un rapport en plusieurs parties :

- **Synthèse** : ce que montre le nuage, ses ruptures et ses principaux dépassements.
- **Anomalie de mesure**, le cas échéant : par exemple des tickets à 0 jour, avec leur nombre, leurs dates et leur répartition.
- **Comportement par lots** : les dates où au moins 3 tickets ont été clôturés, les tickets livrés en lot, et pour chaque lot ses temps de flux, homogènes ou hétérogènes.
- **Tendance temporelle** : la tendance du temps de flux, un tableau par mois (tickets, moyenne, minimum, maximum) et les intervalles sans clôture.
- **Valeurs aberrantes au-delà du P85** : le nombre de tickets au-delà du P85 et de l’UCL, leur concentration et la liste des plus longs.
- **Continuité du flux** : les jours avec au moins une livraison, la densité de livraison et le plus long intervalle sans livraison.
- **Risques identifiés**, avec leur probabilité et leur impact, **Recommandations** classées par priorité, **Questions de rétrospective** et **Limites de l’analyse**.

Le rapport se télécharge en HTML ou en PDF.

<figure>

![L’analyse d’Alice du Nuage de points du temps de flux](/img/fiches/graphique-nuage-points-temps-flux/figure-41.png)

<figcaption>Figure 41 – L’analyse d’Alice du Nuage de points du temps de flux</figcaption>
</figure>

**Exemple.** Le graphique porte sur toute la période, mais Alice limite son analyse aux 3 derniers mois, soit 103 tickets. Elle décrit un flux marqué par des fermetures groupées en fin de mois : plus de la moitié des tickets sont livrés lors de journées d’au moins 3 clôtures, souvent dans des lots qui mêlent des tickets à 0 jour et des retards majeurs. Elle signale 9 tickets à 0 jour comme une anomalie de mesure, 13 tickets au-delà du P85 et 2 au-delà de l’UCL, et une tendance à la dégradation sur le dernier mois. Elle y voit trois risques : des purges administratives récurrentes, des engagements de livraison imprévisibles et un engorgement du travail en cours. Elle recommande notamment de suivre chaque jour l’âge du travail en cours, d’interdire les fermetures directes à 0 jour et de passer d’une clôture par jalon à un flux tiré.

**Comment s’en servir.** Partez de la synthèse, puis confrontez les lots, la tendance et les valeurs aberrantes au tableau [Signaux à surveiller](#signaux-a-surveiller). Ouvrez les points cités pour voir leurs tickets, et décidez avec l’équipe s’il s’agit de cas isolés ou d’un fonctionnement durable. Les questions de rétrospective sont un bon point de départ pour cette discussion.

## Bon à savoir {#bon-a-savoir}

- Le nuage de points garde l’ordre dans le temps, l’histogramme non. Pour lire la forme de la distribution des temps de flux, ouvrez l’[Histogramme du temps de flux](./graphique-histogramme-temps-flux.md).
- Seuls les tickets terminés sont comptés. Un ticket en cours depuis longtemps n’apparaît pas encore : suivez-le avec le [Vieillissement](./graphique-vieillissement.md).
- Les temps de flux sont comptés en jours ouvrés, selon le calendrier du produit : voir [2.9 Les réglages du produit](./produit-reglages.md).
- Alice analyse au plus les 3 derniers mois : si la période du graphique est plus longue, une note le signale en tête du rapport. Ses chiffres peuvent donc différer des lignes du graphique.
- Les valeurs proposées à l’ouverture du graphique (période, étapes, filtres) viennent des réglages par défaut du produit : voir [2.9 Les réglages du produit — Réglages par défaut](./produit-reglages.md#reglages-par-defaut).
- En mode Tableau, chaque colonne est un point : sa date, son temps de flux et son nombre de tickets. Le bouton Graphique revient au graphique.

## Voir aussi {#voir-aussi}

[2.5 Les graphiques](./produit-graphiques.md) · [2.5.3 Histogramme du temps de flux](./graphique-histogramme-temps-flux.md) · [2.5.5 Évolution du temps de flux](./graphique-evolution-temps-flux.md) · [2.5.7 Tendance du temps de flux](./graphique-tendance-temps-flux.md) · [2.5.8 Flux par étape](./graphique-flux-par-etape.md) · [2.5.10 Vieillissement](./graphique-vieillissement.md) · [2.5.15 Nuage de points des échéances](./graphique-nuage-points-echeances.md) · [2.4 Les tableaux de bord](./produit-tableaux-de-bord.md) — carte Temps du flux · [2.6 La liste des tickets](./produit-liste-tickets.md) · [2.9 Les réglages du produit — Réglages par défaut](./produit-reglages.md#reglages-par-defaut)
