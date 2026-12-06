---
id: graphique-suivi-debit
slug: /graphique-suivi-debit
title: "2.5.1 Suivi du débit"
sidebar_label: "2.5.1 Suivi du débit"
sidebar_position: 5.01
guide_version: "8.1"
---

## À quoi sert ce graphique {#a-quoi-sert-ce-graphique}

Le Suivi du débit montre combien de tickets l’équipe termine à chaque période : chaque semaine, toutes les 2 semaines, chaque mois… Il répond à deux questions : à quel rythme livrons-nous, et ce rythme est-il stable ?

C’est le graphique de référence pour parler de livraison sans estimation. Le débit passé est aussi la matière première de la prévision : plus il est régulier, plus la prévision est fiable.

## Pour qui {#pour-qui}

- **Scrum Master, coach agile** : suivre la régularité du rythme, repérer les ruptures et en parler en rétrospective.
- **Product Owner, responsable de livraison** : savoir ce que l’équipe termine habituellement avant de s’engager sur un périmètre ou une date.
- **Manager** : voir l’effet d’un changement (composition de l’équipe, organisation, outillage) sur la livraison.

## Comment y accéder {#comment-y-acceder}

En-tête du produit › Graphiques › Suivi du débit.

## Ce que vous voyez {#ce-que-vous-voyez}

<figure>

![Le Suivi du débit, avec les tickets d’une période](/img/fiches/produit-graphiques/figure-15.png)

<figcaption>Figure 15 – Le Suivi du débit, avec les tickets d’une période</figcaption>
</figure>

| Élément | Ce qu’il montre |
| --- | --- |
| Les barres | Le nombre de tickets terminés à chaque période. Chaque barre est découpée selon Grouper par, par exemple par type de ticket. |
| La courbe Moyenne | Le débit moyen par période, depuis la première période affichée. Elle se stabilise à mesure que les périodes s’ajoutent. |
| Les lignes 25 %, 50 %, 75 %, 85 % et 98 % | Les centiles du débit, avec leur valeur en tickets. Par exemple, « 85 % (36 tickets) » : 85 % des périodes ont livré 36 tickets ou moins. |
| Les lignes LCL et UCL | Les limites de contrôle, basse et haute : la plage dans laquelle le débit varie normalement. |
| Les lignes LNPL et UNPL | Les limites naturelles du processus, basse et haute, calculées à partir des écarts d’une période à l’autre. Une période au-delà mérite qu’on en cherche la cause. |
| La légende | Chaque élément du graphique, avec sa valeur en tickets pour les lignes. |
| La barre de navigation | Au-dessus du graphique, un aperçu de toute la période, avec une poignée à chaque extrémité. |
| Le type de distribution | Sous le graphique : « Distribution Thin-Tailed » quand les périodes exceptionnelles restent proches des périodes habituelles, ce qui rend la prévision fiable ; une distribution à queue épaisse signale des écarts rares mais forts. |
| Le panneau de filtres | À gauche : Période, Cycle, Débit par, Étape, Grouper par, puis les filtres communs à tous les graphiques. |

## Ce que vous pouvez faire {#ce-que-vous-pouvez-faire}

Les filtres, la liste des tickets d’une barre, le tableau et l’analyse d’Alice sont communs à tous les graphiques : voir [2.5 Les graphiques](./produit-graphiques.md). Propres à ce graphique :

- **Choisir le cycle** : la durée de chaque période, par exemple hebdomadaire, toutes les 2 semaines ou mensuel.
- **Choisir l’étape de fin** : avec Débit par et Étape, indiquez l’étape à partir de laquelle un ticket est compté comme terminé, par exemple Done.
- **Découper les barres** : avec Grouper par, par exemple par type de ticket.
- **Zoomer sur une partie de la période** : faites glisser les poignées de la barre de navigation.
- **Lire une définition** : survolez le ⓘ devant le titre du graphique ou à côté du type de distribution.

## Comment le lire {#comment-le-lire}

Lisez le graphique de gauche à droite, en quatre temps :

1. **Le niveau** : la courbe Moyenne et la ligne 50 % donnent le débit habituel de l’équipe.
2. **La régularité** : la plupart des barres tiennent-elles entre les lignes 25 % et 85 % ? Plus l’écart entre ces deux lignes est faible, plus le rythme est prévisible.
3. **Les exceptions** : une barre au-delà des limites (UCL, UNPL) ou à zéro n’est pas une variation ordinaire. Cherchez-en la cause avant d’en tirer une tendance.
4. **La composition** : avec Grouper par, regardez ce qui remplit les barres, par exemple la part des bugs.

Comparez des périodes comparables : la dernière période est souvent incomplète, puisqu’elle est encore en cours.

## Cas d’usage {#cas-dusage}

| Situation | Ce que montre le graphique | Ce qu’on en conclut |
| --- | --- | --- |
| Le Product Owner prépare une release et doit annoncer ce qui tiendra dans les 3 prochains mois. | Un débit mensuel le plus souvent entre 16 et 36 tickets, avec une médiane à 21. | S’engager sur le bas de la fourchette, et confirmer la date avec [la prévision](./produit-prevision.md) plutôt qu’avec la moyenne. |
| L’équipe a limité son travail en cours il y a deux mois. | Les barres des derniers mois sont plus régulières, et la moyenne remonte. | Le changement porte ses fruits : le garder, et le revoir en rétrospective dans quelques périodes. |
| Le débit d’un mois dépasse nettement les autres. | Une barre au-dessus de la ligne 98 %, remplie surtout de tâches. | Ouvrir la barre pour voir ses tickets : une fermeture en masse ou un nettoyage du backlog ne reflète pas le rythme réel. |
| Les parties prenantes trouvent que « l’équipe livre moins ». | Un débit stable, mais une part de bugs qui augmente. | Le sujet n’est pas la vitesse mais la qualité : en parler avec le taux d’anomalie du tableau de bord. |

## Signaux à surveiller {#signaux-a-surveiller}

| Signal | Ce qu’il peut indiquer |
| --- | --- |
| Des barres très irrégulières, un écart large entre 25 % et 85 % | Du travail livré par lots (fin de sprint, mise en production groupée), des tickets de tailles très différentes, trop de travail en cours. |
| Une barre au-delà de UCL ou de UNPL | Un événement exceptionnel : fermeture en masse, nettoyage du backlog, découpage tardif de tickets. |
| Une ou plusieurs périodes à zéro | Une interruption (congés, gel des livraisons), un blocage, ou des tickets qui n’atteignent pas l’étape de fin choisie. |
| Une moyenne qui baisse période après période | Une baisse durable de la capacité, plus de travail invisible (support, incidents), ou des tickets plus gros. |
| Une part de bugs qui augmente | Une dette de qualité qui prend la place du travail planifié. |
| Un débit en hausse soudaine sans changement d’équipe | Des tickets découpés plus finement, ou un changement de workflow : vérifiez les réglages avant de conclure. |

## L’analyse d’Alice {#lanalyse-dalice}

Sur ce graphique, Alice analyse :

- le niveau du débit et sa tendance, période après période ;
- sa régularité : l’écart entre les centiles, le type de distribution ;
- les périodes exceptionnelles, au-delà des limites, et les périodes sans livraison ;
- la composition des barres, par exemple la part des bugs ;
- ce que ce débit permet de prévoir, et les points à discuter avec l’équipe.

**Exemple.** Sur le graphique de la figure 15, débit mensuel de mai à novembre, l’analyse relève un débit habituel autour de 21 tickets par mois, une distribution Thin-Tailed, donc un rythme assez prévisible, et un mois de septembre à 55 tickets, au-dessus de la limite UNPL (52). Elle invite à vérifier les tickets de septembre avant de compter ce mois dans une prévision, et rappelle que novembre est encore en cours.

**Comment s’en servir.** Partez des signaux de l’analyse et confrontez-les au tableau [Signaux à surveiller](#signaux-a-surveiller) : ouvrez la barre concernée pour voir ses tickets, puis décidez avec l’équipe s’il s’agit d’un événement ponctuel ou d’un changement durable. L’analyse porte sur la période et les filtres du moment où elle a été lancée.

## Bon à savoir {#bon-a-savoir}

- Le débit compte des tickets, pas des points ni des jours : un gros ticket et un petit comptent autant. Des tickets de taille comparable rendent le débit plus parlant.
- Un ticket compte dans la période où il atteint l’étape de fin choisie.
- Les valeurs proposées à l’ouverture du graphique (période, cycle, étapes, filtres) viennent des réglages par défaut du produit : voir [2.9 Les réglages du produit — Réglages par défaut](./produit-reglages.md#reglages-par-defaut).
- La carte Débit du tableau de bord et ce graphique ne mesurent pas exactement la même chose : la carte porte sur la période de calcul du produit, le graphique sur sa propre période et son étape de fin. Ne cherchez pas à les faire correspondre.

## Voir aussi {#voir-aussi}

[2.5 Les graphiques](./produit-graphiques.md) · [2.4 Les tableaux de bord](./produit-tableaux-de-bord.md) — carte Débit · [2.7 La prévision](./produit-prevision.md) · [2.9 Les réglages du produit — Réglages par défaut](./produit-reglages.md#reglages-par-defaut)
