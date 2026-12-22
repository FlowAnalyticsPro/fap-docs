---
id: graphique-carte-xmr-temps-flux
slug: /graphique-carte-xmr-temps-flux
title: "2.5.6 Carte XmR du temps de flux"
sidebar_label: "2.5.6 Carte XmR du temps de flux"
sidebar_position: 5.06
guide_version: "8.1"
video: ZFn6NiLiGAI
---

## À quoi sert ce graphique {#a-quoi-sert-ce-graphique}

La Carte XmR du temps de flux est une carte de contrôle : elle montre le temps de flux de chaque ticket terminé, dans l’ordre de fin, avec des limites calculées sur une référence, et signale les comportements inhabituels du processus. Elle répond à deux questions : le temps de flux est-il stable, donc prévisible, et quels tickets ou quelles séries de tickets sortent du fonctionnement habituel ?

Elle complète les autres graphiques du temps de flux : le [Nuage de points du temps de flux](./graphique-nuage-points-temps-flux.md) montre chaque ticket à sa date ; l’[Évolution du temps de flux](./graphique-evolution-temps-flux.md) résume chaque mois ; la Carte XmR range les tickets dans l’ordre où ils ont été terminés, mesure l’écart d’un ticket au suivant et applique des règles de détection, pour distinguer la variation normale des vrais signaux.

## Pour qui {#pour-qui}

- **Scrum Master, coach agile** : savoir si un temps de flux long est une variation normale ou un signal, et ne lancer une action que sur un vrai signal.
- **Product Owner, responsable de livraison** : vérifier que le processus est assez stable pour que ses délais passés servent à prévoir.
- **Manager** : voir si un changement d’organisation ou de pratique a déplacé le temps de flux.

## Comment y accéder {#comment-y-acceder}

En-tête du produit › Graphiques › Carte XmR du temps de flux.

## Ce que vous voyez {#ce-que-vous-voyez}

<figure>

![La Carte XmR du temps de flux, avec le détail d’un point](/img/fiches/graphique-carte-xmr-temps-flux/figure-46.png)

<figcaption>Figure 46 – La Carte XmR du temps de flux</figcaption>
</figure>

| Élément | Ce qu’il montre |
| --- | --- |
| Le statut | À côté du titre, Signal détecté dès qu’une règle de détection est déclenchée. La mention Hors blocage s’y ajoute quand le temps de blocage est exclu. |
| Les chiffres clés | Sous le titre : la moyenne, la limite haute et la limite basse (XmR), l’écart mobile moyen, la référence (les tickets sur lesquels les limites sont calculées) et le nombre de tickets en signal. |
| Le message | Un repère sur les signaux, par exemple combien de points au-delà de la limite haute sont des tickets bloqués dans le flux. |
| Temps de flux des tickets (X) | Un point par ticket terminé : son rang dans l’ordre de fin en abscisse, son temps de flux en jours en ordonnée. L’axe vertical prend le nom du temps mesuré. |
| Les signaux | Un triangle rouge pour un ticket en signal au-dessus de la moyenne, un triangle vert pour un ticket en signal sous la moyenne. Un cercle vide marque un ticket exclu de la référence. |
| Les lignes | La moyenne, la limite haute (XmR), au-delà de laquelle un temps de flux sort du fonctionnement habituel, et les lignes 1 sigma et 2 sigma, qui servent aux règles de détection. La limite basse n’est tracée que si elle est au-dessus de zéro. |
| La zone de référence | La bande bleue : les tickets sur lesquels la moyenne et les limites sont calculées. |
| Écarts mobiles (mR) | Pour chaque ticket, l’écart de temps de flux avec le ticket précédent, avec l’écart mobile moyen et sa limite haute. Un point rouge marque un écart au-delà de la limite : un saut brutal d’un ticket au suivant. La flèche à côté du titre replie ce graphique. |
| Les barres de navigation | Sous chaque graphique, pour zoomer sur une partie des tickets. |
| Règles de détection | Sous les graphiques, les quatre règles, chacune avec son état (Déclenchée) et ses tickets : un point au-delà d’une limite ; 2 points sur 3 consécutifs au-delà de la même ligne 2 sigma ; 4 points sur 5 consécutifs au-delà de la même ligne 1 sigma ; 8 points consécutifs du même côté de la moyenne. |
| Le panneau Filtres | À gauche : Période, Première étape, Dernière étape, Temps de blocage, les filtres des tickets, Référence et Lignes 1 et 2 sigma. La flèche ‹ replie le panneau. |

## Ce que vous pouvez faire {#ce-que-vous-pouvez-faire}

Les actions communes à tous les graphiques (filtrer, afficher le tableau, demander une analyse à Alice) sont décrites dans [2.5 Les graphiques](./produit-graphiques.md). Période, Première et Dernière étape, Temps de blocage et les filtres des tickets fonctionnent comme pour l’[Histogramme du temps de flux](./graphique-histogramme-temps-flux.md#ce-que-vous-pouvez-faire). La liste des tickets et la fiche détaillée d’un ticket fonctionnent comme pour le [Suivi du débit](./graphique-suivi-debit.md#ce-que-vous-pouvez-faire). Propres à ce graphique :

- **Choisir la référence** : dans Référence, Automatique calcule les limites sur les 20 premiers tickets terminés de la période ; Manuelle permet de choisir le nombre de tickets et le ticket de départ, ou de repartir du premier ticket. Vous pouvez aussi faire glisser la souris sur le graphique pour placer la zone de référence. La moyenne, les limites et les signaux sont recalculés.
- **Exclure un ticket de la référence** : cliquez sur son point. Un ticket atypique dans la référence élargit les limites et masque des signaux.
- **Voir ce que coûtent les blocages** : avec Temps de blocage sur Exclu, le graphique porte la mention Hors blocage et un message compare la limite haute en temps total et hors blocage, ainsi que le nombre de points au-delà et de tickets en signal. Une ligne grise rappelle la limite haute en temps total.
- **Afficher ou masquer les lignes sigma** : avec l’interrupteur Lignes 1 et 2 sigma.
- **Lire le détail d’un point** : survolez-le. Sur la carte X, l’infobulle donne le ticket, sa date de fin, son temps de flux, son temps bloqué dans le flux, son écart mobile et les règles déclenchées ; sur la carte des écarts mobiles, l’écart et le ticket auquel il est comparé.
- **Voir les tickets d’une règle** : cliquez sur le titre d’une règle pour faire ressortir ses points sur le graphique ; une étiquette en tête du graphique le rappelle, sa croix revient à l’affichage complet. Voir les N tickets ouvre leur liste, avec une explication de la règle.
- **Lister le ticket d’un point** : cliquez dessus. La liste s’ouvre à droite et précise si le ticket est dans la zone de référence ou comparé aux limites. Elle donne notamment son rang, son temps de flux, sa date de fin, son temps bloqué dans le flux et son temps hors blocage ; Colonnes en ajoute d’autres.
- **Voir le détail d’un ticket** : cliquez sur un ticket de la liste. Sa fiche détaillée donne ses temps, son efficience, son temps de blocage et son parcours étape par étape ; le bouton Ouvrir le ticket dans Jira l’ouvre dans Jira.
- **Zoomer sur une partie des tickets** : faites glisser les poignées de la barre de navigation ; le bouton − revient à tous les tickets.
- **Exporter un graphique** : le bouton … de chaque graphique l’exporte en image (PNG, JPG, SVG ou PDF) ou l’imprime (Imprimer) ; l’icône voisine l’affiche en plein écran.

<figure>

![Les tickets d’une règle de détection, avec ses points mis en évidence](/img/fiches/graphique-carte-xmr-temps-flux/figure-47.png)

<figcaption>Figure 47 – Les tickets d’une règle de détection</figcaption>
</figure>

<figure>

![La fiche détaillée d’un ticket, avec l’infobulle du bouton Ouvrir le ticket dans Jira](/img/fiches/graphique-carte-xmr-temps-flux/figure-48.png)

<figcaption>Figure 48 – La fiche détaillée d’un ticket</figcaption>
</figure>

## Comment le lire {#comment-le-lire}

Lisez la carte en quatre temps :

1. **La référence** : vérifiez qu’elle représente un fonctionnement normal de l’équipe. Si elle contient des tickets atypiques ou déjà en signal, les limites sont faussées : excluez ces tickets ou placez la référence sur une période plus homogène.
2. **Les points entre les limites** : c’est la variation normale du processus. Tant qu’un ticket reste sous la limite haute, chercher la cause de sa durée mène rarement loin : seul un changement du processus réduira les délais.
3. **Les signaux** : un point au-delà de la limite haute est un ticket qui sort du fonctionnement habituel ; une série de points du même côté de la moyenne, ou proches des lignes sigma, indique que le temps de flux s’est déplacé. Ce sont les cas à comprendre.
4. **Les écarts mobiles** : des pics au-delà de leur limite signalent des sauts brutaux d’un ticket au suivant, par exemple une alternance de tickets très courts et très longs.

Un processus sans signal est prévisible : ses délais passés servent alors à annoncer les délais futurs.

## Cas d’usage {#cas-dusage}

| Situation | Ce que montre le graphique | Ce qu’on en conclut |
| --- | --- | --- |
| Un ticket a pris beaucoup plus de temps que d’habitude. | Son point reste sous la limite haute. | Une variation normale : inutile d’en chercher la cause ; pour aller plus vite, il faut changer le processus. |
| Quelques tickets dépassent nettement la limite haute. | Des triangles rouges isolés, et des pics sur la carte des écarts mobiles. | Des causes particulières : ouvrir ces tickets et chercher ce qui les a retenus (blocage, dépendance, oubli). |
| Les tickets au-delà de la limite sont presque tous bloqués. | Avec Temps de blocage sur Exclu, la plupart repassent sous la limite haute. | Les blocages font les délais : les traiter réduira plus les délais que d’accélérer le travail lui-même. |
| L’équipe a changé sa façon de travailler. | Depuis, la règle 4 se déclenche : une longue série de points sous la moyenne. | Le temps de flux a baissé durablement : placer la référence après le changement pour recalculer les limites. |

## Signaux à surveiller {#signaux-a-surveiller}

| Signal | Ce qu’il peut indiquer |
| --- | --- |
| Un point au-delà de la limite haute (règle 1) | Une cause particulière : blocage long, dépendance externe, ticket oublié ou clôturé après coup. |
| Des points groupés au-delà des lignes 2 sigma ou 1 sigma (règles 2 et 3) | Une période où le flux s’engorge : trop de travail commencé en même temps. |
| 8 points consécutifs du même côté de la moyenne (règle 4) | Un déplacement durable du temps de flux, à la hausse ou à la baisse. |
| Des pics sur la carte des écarts mobiles | Des sauts brutaux d’un ticket au suivant : des tickets de tailles très différentes. |
| Beaucoup de tickets en signal dans la référence | Une référence peu représentative : des limites trop larges qui masquent des signaux. |
| Beaucoup de points à 0 jour | Des tickets fermés sans traverser le flux. |

## L’analyse d’Alice {#lanalyse-dalice}

Sur ce graphique, Alice produit un rapport en plusieurs parties, qui reprend en tête la période, le flux mesuré, la référence, les types de tickets et les filtres du graphique :

- **Synthèse** : le statut, la moyenne, les limites haute et basse, le nombre de tickets en signal et la référence.
- **Signaux** : chaque règle de détection, déclenchée ou non, avec ses tickets.
- **Changement de niveau** : les séries de tickets consécutifs au-dessus ou au-dessous de la moyenne, et le ticket à partir duquel elles commencent.
- **Variabilité** : l’écart mobile moyen, la limite haute des écarts mobiles et les écarts au-delà, avec leur interprétation.
- **Qualité de la référence** : la référence, le nombre de tickets exclus et de tickets en signal dans la référence, si les limites sont provisoires, un conseil et les tickets à examiner.
- **Risques**, avec leur probabilité et leur impact, **Recommandations** classées par priorité, avec leur impact attendu, **Questions pour la rétrospective** et **Données manquantes**.

Le rapport se télécharge en HTML ou en PDF.

<figure>

![L’analyse d’Alice de la Carte XmR du temps de flux, avec la synthèse et les signaux](/img/fiches/graphique-carte-xmr-temps-flux/figure-49.png)

<figcaption>Figure 49 – L’analyse d’Alice de la Carte XmR du temps de flux</figcaption>
</figure>

**Exemple.** Sur toute la période, Alice relève un signal : une moyenne de 20,6 jours, une limite haute de 90,9 jours et 50 tickets en signal sur 187, avec les quatre règles déclenchées. Elle décrit trois changements de niveau, une série de 15 tickets sous la moyenne puis deux séries au-dessus, et 15 écarts mobiles au-delà de leur limite, signe d’une alternance brutale entre tickets instantanés et tickets longuement bloqués. Elle juge la référence peu fiable : sur ses 20 tickets, 16 sont en signal, et un ticket à plus de 200 jours gonfle les limites ; elle conseille d’exclure des tickets. Elle y voit trois risques : des délais de livraison imprévisibles, des goulots d’étranglement masqués et des limites de variabilité sous-évaluées. Elle recommande d’assainir la zone de référence, de mettre sous contrôle l’âge des éléments en cours, de réguler le travail en cours et de standardiser la taille et les critères de démarrage des tickets.

**Comment s’en servir.** Commencez par la qualité de la référence : si Alice conseille d’exclure des tickets ou de déplacer la référence, faites-le, puis relancez l’analyse. Confrontez ensuite les signaux et les changements de niveau au tableau [Signaux à surveiller](#signaux-a-surveiller), ouvrez les tickets cités et décidez avec l’équipe s’il s’agit de causes particulières ou d’un déplacement du processus. Les questions pour la rétrospective sont un bon point de départ pour cette discussion.

## Bon à savoir {#bon-a-savoir}

- Les limites dépendent de la référence : changez-la, et les limites, les signaux et le nombre de tickets en signal changent aussi.
- L’axe horizontal est le rang du ticket dans l’ordre de fin, pas une date : pour situer les tickets dans le temps, ouvrez le [Nuage de points du temps de flux](./graphique-nuage-points-temps-flux.md).
- Seuls les tickets terminés sont comptés. Un ticket en cours depuis longtemps n’apparaît pas encore : suivez-le avec le [Vieillissement](./graphique-vieillissement.md).
- Avec Temps de blocage sur Exclu, le temps de flux hors blocage est une projection : il n’alimente ni le niveau de service attendu, ni la prévision, ni les cartes du tableau de bord.
- Les temps de flux sont comptés en jours ouvrés, selon le calendrier du produit : voir [2.9 Les réglages du produit](./produit-reglages.md).
- Les valeurs proposées à l’ouverture du graphique (période, étapes, filtres) viennent des réglages par défaut du produit : voir [2.9 Les réglages du produit — Réglages par défaut](./produit-reglages.md#reglages-par-defaut).
- En mode Tableau, chaque ligne est un ticket : son rang, sa clé, son type, sa date de fin, son temps de flux, son écart mobile, s’il fait partie de la référence, les règles qu’il déclenche et son temps bloqué dans le flux. Le bouton Graphique revient au graphique.

## Voir aussi {#voir-aussi}

[2.5 Les graphiques](./produit-graphiques.md) · [2.5.4 Nuage de points du temps de flux](./graphique-nuage-points-temps-flux.md) · [2.5.5 Évolution du temps de flux](./graphique-evolution-temps-flux.md) · [2.5.7 Tendance du temps de flux](./graphique-tendance-temps-flux.md) · [2.6 La liste des tickets](./produit-liste-tickets.md) · [2.9 Les réglages du produit — Réglages par défaut](./produit-reglages.md#reglages-par-defaut)
