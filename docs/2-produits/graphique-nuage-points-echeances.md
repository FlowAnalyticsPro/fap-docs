---
id: graphique-nuage-points-echeances
slug: /graphique-nuage-points-echeances
title: "2.5.15 Nuage de points des échéances"
sidebar_label: "2.5.15 Nuage de points des échéances"
sidebar_position: 5.15
guide_version: "8.1"
video: JFka4aMcTi4
---

## À quoi sert ce graphique {#a-quoi-sert-ce-graphique}

Le Nuage de points des échéances compare, pour les tickets terminés, la date promise et la date de fin. Il répond à deux questions : les échéances sont-elles tenues, et de combien de jours s’en écarte-t-on, en retard comme en avance ?

Il sert aussi à juger les échéances elles-mêmes : des dates toutes posées le même jour, ou tenues avec deux mois d’avance, en disent long sur la façon dont elles sont fixées.

Il ne dit rien de la durée du travail : un ticket peut être très long et finir à l’heure. Pour les délais, ouvrez le [Nuage de points du temps de flux](./graphique-nuage-points-temps-flux.md), qui place chaque ticket à sa date de fin. Pour voir venir les retards des tickets encore en cours, ouvrez le [Vieillissement](./graphique-vieillissement.md).

## Pour qui {#pour-qui}

- **Product Owner, responsable de livraison** : savoir quelle part des engagements est tenue, et avec quelle marge annoncer les prochains.
- **Équipe, Scrum Master, coach agile** : retrouver les tickets livrés en retard, chercher leur cause commune et en parler en rétrospective.
- **Manager** : vérifier que les dates promises reposent sur ce que l’équipe sait faire, et pas seulement sur le calendrier.

## Comment y accéder {#comment-y-acceder}

En-tête du produit › Graphiques › Nuage de points des échéances.

## Ce que vous voyez {#ce-que-vous-voyez}

<figure>

![Le Nuage de points des échéances sur toute la période, avec le détail de deux tickets terminés 59 jours en retard](/img/fiches/graphique-nuage-points-echeances/figure-90.png)

<figcaption>Figure 90 – Le Nuage de points des échéances</figcaption>
</figure>

| Élément | Ce qu’il montre |
| --- | --- |
| Les points | La date d’échéance en abscisse, l’écart en jours ouvrés entre l’échéance et la fin du ticket en ordonnée. Au-dessus de zéro, le ticket s’est terminé en retard ; en dessous, en avance. Les tickets de même échéance et de même écart partagent un seul point. |
| Les couleurs | Vert : en avance. Jaune : le jour même. Orange : quelques jours de retard. Rouge : un retard plus important. |
| Les lignes 25 %, 50 %, 75 %, 85 % et 98 % | Les centiles de l’écart, avec leur valeur en jours : 85 % des tickets se sont terminés au plus avec l’écart de la ligne 85 %. |
| Les lignes LCL et UCL | Les limites de contrôle, basse et haute : la plage dans laquelle l’écart varie normalement. |
| Les lignes LNPL et UNPL | Les limites naturelles du processus, basse et haute. Un retard au-delà de la limite haute mérite qu’on en cherche la cause. |
| La légende | Chaque élément du graphique, avec sa valeur en jours pour les lignes. |
| La barre de navigation | Au-dessus du graphique, un aperçu de toute la période. |
| Sélection multiple | Au-dessus du graphique, l’interrupteur qui permet de lister les tickets de plusieurs points à la fois. |
| Le panneau Filtres | À gauche : Période et Bloqué, puis les filtres des tickets. La flèche ‹ replie le panneau. |

## Ce que vous pouvez faire {#ce-que-vous-pouvez-faire}

Les actions communes à tous les graphiques (filtrer, afficher le tableau, demander une analyse à Alice) sont décrites dans [2.5 Les graphiques](./produit-graphiques.md). La liste des tickets et la fiche détaillée d’un ticket fonctionnent comme pour le [Suivi du débit](./graphique-suivi-debit.md#ce-que-vous-pouvez-faire). Propres à ce graphique :

- **Choisir la période** : une période prédéfinie, de La semaine dernière à 6 derniers mois, Tout, ou Définir… pour choisir les dates.
- **Isoler les tickets bloqués** : dans Bloqué, choisissez Oui pour ne garder que les tickets bloqués, Non pour les écarter, Tous pour revenir à l’ensemble. Comparez les deux nuages pour voir si les blocages expliquent les retards.
- **Lire le détail d’un point** : survolez-le pour voir son échéance, son écart, en retard ou en avance, et ses tickets.
- **Zoomer sur une partie de la période** : faites glisser les poignées de la barre de navigation, ou la souris sur le graphique ; le bouton − revient à toute la période.
- **Lister les tickets d’un point** : cliquez dessus. La liste s’ouvre à droite, sous la date et l’écart du point. Elle donne pour chaque ticket son écart à l’échéance, sa date d’échéance et sa date de fin ; Colonnes en ajoute d’autres, comme le temps de cycle, le blocage ou la feature. Les étiquettes Bug, Story et Task, avec leur nombre, filtrent la liste d’un clic.
- **Détacher la liste** : affichez-la dans une fenêtre flottante, à déplacer, agrandir ou réduire, pour garder le graphique entier sous les yeux.
- **Lister les tickets de plusieurs points** : activez Sélection multiple, ou utilisez Maj + clic. La liste indique le nombre de points sélectionnés et regroupe les tickets par date et par écart.
- **Voir le détail d’un ticket** : cliquez sur un ticket de la liste. Sa fiche rappelle son échéance et son écart, par exemple « 30/06/2026 (+4 j) » ; les flèches passent au ticket précédent ou suivant, et le bouton Ouvrir le ticket dans Jira l’ouvre dans Jira.
- **Exporter le graphique** : le bouton … l’exporte en image (PNG, JPG, SVG ou PDF) ou en données (JSON, CSV, XLSX, HTML ou PDF), ou l’imprime (Imprimer) ; l’icône voisine l’affiche en plein écran.

Les réglages du panneau Filtres s’appliquent avec le bouton Appliquer ; RÀZ filtres revient aux valeurs par défaut.

<figure>

![La liste des deux tickets d’un point, dans une fenêtre flottante au-dessus du graphique](/img/fiches/graphique-nuage-points-echeances/figure-91.png)

<figcaption>Figure 91 – Les tickets d’un point, dans une fenêtre flottante</figcaption>
</figure>

<figure>

![Les dix tickets de quatre points sélectionnés, regroupés par date et par écart](/img/fiches/graphique-nuage-points-echeances/figure-92.png)

<figcaption>Figure 92 – Les tickets de quatre points sélectionnés</figcaption>
</figure>

<figure>

![La fiche détaillée d’un ticket, avec l’infobulle du bouton Ouvrir le ticket dans Jira](/img/fiches/graphique-nuage-points-echeances/figure-93.png)

<figcaption>Figure 93 – La fiche détaillée d’un ticket</figcaption>
</figure>

## Comment le lire {#comment-le-lire}

Lisez le graphique en quatre temps :

1. **La ligne zéro** : tout ce qui est au-dessus est en retard. Cherchez ensuite la première ligne de centile qui passe au-dessus : elle dit quelle part des engagements est tenue, et de combien les autres débordent.
2. **Les points du haut** : ce sont les plus gros retards. Au-delà de la ligne UNPL, le retard sort de l’ordinaire : ouvrez ces tickets un par un.
3. **Les points du bas** : une grande avance n’est pas forcément une bonne nouvelle. L’échéance était peut-être fixée trop loin.
4. **La répartition des dates** : des points dispersés montrent des échéances fixées ticket par ticket ; quelques colonnes bien remplies, des dates jalons.

Prenons la figure 90. La ligne 75 % est à zéro et la ligne 85 % à 3 jours : trois tickets sur quatre respectent leur échéance, et 85 % se terminent au plus 3 jours ouvrés après. L’équipe tient donc la plupart de ses dates.

Presque tous les points s’alignent sur trois dates : le 30 juin, le 30 septembre et le 31 décembre. Les échéances sont des fins de trimestre, pas des dates calculées pour chaque ticket. Cela explique aussi les grandes avances : au 30 septembre, un seul point, à 53 jours d’avance, regroupe 17 tickets.

Regardez enfin les retards. Neuf tickets attendus le 30 septembre se sont terminés avec le même retard, 22 jours ouvrés : ils sont sortis ensemble, et leur cause est sans doute commune. À l’inverse, le point tout en haut, à 98 jours, est seul : son explication est propre à ce ticket.

Le graphique dit de combien l’échéance est manquée, pas pourquoi. Ouvrez la fiche des tickets concernés pour voir où ils ont attendu.

## Cas d’usage {#cas-dusage}

| Situation | Ce que montre le graphique | Ce qu’on en conclut |
| --- | --- | --- |
| On doit annoncer une date à un client. | La ligne 85 % est à 3 jours. | Dans 85 % des cas, le ticket se termine au plus tard 3 jours ouvrés après la date : annoncer cette marge, ou avancer l’échéance interne. |
| La direction trouve que l’équipe est toujours en retard. | La ligne 75 % est à zéro, et les retards viennent de quelques points hauts. | La plupart des dates sont tenues : traiter les exceptions plutôt que changer toute l’organisation. |
| Plusieurs tickets sont livrés en retard le même jour. | Un seul point au-dessus de zéro regroupe de nombreux tickets. | Une cause commune : une mise en production décalée ou une validation en attente. Lister ces tickets pour la trouver. |
| On veut savoir si les blocages font manquer les échéances. | Avec Bloqué sur Oui, les points montent nettement. | Les blocages coûtent des engagements : les lever plus tôt, ou en tenir compte dans les dates. |
| On prépare les échéances du prochain trimestre. | Les points forment une colonne en fin de trimestre, avec de très grandes avances. | Les dates suivent le calendrier : les fixer à partir des temps de flux observés, et les répartir. |

## Signaux à surveiller {#signaux-a-surveiller}

| Signal | Ce qu’il peut indiquer |
| --- | --- |
| Des retards qui grandissent d’une échéance à l’autre | Des dates de moins en moins réalistes, ou un flux qui ralentit. |
| Beaucoup de tickets très en avance | Des échéances fixées avec trop de marge : elles n’aident plus à choisir les priorités. |
| Tous les points sur quelques dates | Des échéances administratives, en fin de mois ou de trimestre, et un risque d’embouteillage à ces dates. |
| De nombreux tickets au même écart | Une livraison par lot : les tickets ont attendu la même mise en production ou la même validation. |
| Un point isolé au-dessus de la ligne UNPL | Un retard hors norme, avec sa cause propre : blocage long, dépendance, ticket oublié ou échéance jamais mise à jour. |
| La ligne 50 % au-dessus de zéro | Plus d’un ticket sur deux en retard : les échéances ne sont plus crédibles. |
| Très peu de points | Peu de tickets portent une échéance dans Jira : ne concluez pas pour toute l’équipe. |

## L’analyse d’Alice {#lanalyse-dalice}

Sur ce graphique, Alice juge la tenue des engagements : la part des tickets à l’heure, les dates qui concentrent les retards et la façon dont les échéances sont fixées. Son rapport rappelle en tête la période, les types de tickets et les filtres. Si la période du graphique est plus longue, une note précise que l’analyse est limitée aux 3 derniers mois. Le rapport comprend :

- **Synthèse** : la part des échéances tenues, la date la plus critique et le point principal à retenir.
- **Taux de ponctualité** : un verdict, les tickets à l’heure et en retard, le retard moyen et maximal, l’avance moyenne, et l’écart avec l’objectif de 85 %, traduit en nombre de tickets à rattraper.
- **Analyse par date d’échéance** : pour chaque date, le nombre de tickets, la part à l’heure et la liste des tickets avec leur écart. Une date qui en regroupe beaucoup est signalée comme jalon.
- **Tickets en retard — détail** : chaque ticket en retard, avec sa gravité, et s’il est isolé ou au-delà de la ligne UNPL.
- **Tendance temporelle** : l’évolution du taux de ponctualité d’une échéance à l’autre.
- **Risques identifiés**, avec leur probabilité et leur impact, **Recommandations**, classées par priorité, **Questions de rétrospective** et **Limites de l’analyse**.

Le rapport se télécharge en HTML ou en PDF.

<figure>

![L’analyse d’Alice du Nuage de points des échéances, avec le taux de ponctualité et l’analyse par date d’échéance](/img/fiches/graphique-nuage-points-echeances/figure-94.png)

<figcaption>Figure 94 – L’analyse d’Alice du Nuage de points des échéances</figcaption>
</figure>

**Exemple.** Sur les 3 derniers mois du graphique de la figure 90, Alice juge la ponctualité insuffisante : 62,3 % des tickets sont à l’heure, 38 sur 61, avec un retard moyen de 22,35 jours. Le taux passe de 47,6 % pour l’échéance du 30 septembre à 100 % pour celle du 31 décembre : la tendance s’améliore. Elle relève trois risques, dont la concentration des échéances sur les fins de trimestre, et recommande de fixer les dates à partir du temps de flux observé. En rétrospective, elle demande ce qui a provoqué la livraison groupée de neuf tickets avec 22 jours de retard.

**Comment s’en servir.** Partez de l’analyse par date, puis retrouvez les mêmes colonnes sur le graphique. Vérifiez les totaux avant de les citer : dans l’exemple, Alice annonce 22 tickets en retard pour le 30 septembre, mais son tableau n’en liste que 21. Dans l’analyse par date, les avances portent elles aussi le signe + : c’est la couleur qui les distingue, vert pour l’avance, orange ou rouge pour le retard. Une question de rétrospective situe la livraison groupée le 22 octobre, soit 22 jours calendaires après l’échéance ; comptés en jours ouvrés, comme sur le graphique, 22 jours mènent au 30 octobre. Confrontez enfin le rapport au tableau [Signaux à surveiller](#signaux-a-surveiller), et parlez-en avec l’équipe à partir des questions de rétrospective.

## Bon à savoir {#bon-a-savoir}

- Seuls les tickets qui ont une date d’échéance dans Jira apparaissent.
- L’écart est compté en jours ouvrés : 59 jours de retard sur le 30 septembre mènent au 23 décembre, soit 84 jours calendaires.
- Le graphique suit la date d’échéance, pas la date de fin : un ticket terminé en décembre apparaît en juin s’il était promis pour juin.
- Les couleurs suivent des seuils différents sur le graphique et dans la liste : un retard de 7 jours est orange sur l’un, rouge dans l’autre. Fiez-vous à l’écart en jours.
- La limite UNPL dépend de la période : 65 jours sur la figure 90, 58 dans l’analyse d’Alice, limitée à 3 mois. Un même ticket peut donc être hors norme dans l’une et pas dans l’autre.
- En mode Tableau, chaque colonne est un point : la date, les jours depuis la date d’échéance et le nombre de tickets.
- Les valeurs proposées à l’ouverture du graphique viennent des réglages par défaut du produit : voir [2.9 Les réglages du produit — Réglages par défaut](./produit-reglages.md#reglages-par-defaut).

## Voir aussi {#voir-aussi}

[2.5 Les graphiques](./produit-graphiques.md) · [2.5.16 Histogramme des échéances](./graphique-histogramme-echeances.md) · [2.5.4 Nuage de points du temps de flux](./graphique-nuage-points-temps-flux.md) · [2.5.10 Vieillissement](./graphique-vieillissement.md) · [2.5.8 Flux par étape](./graphique-flux-par-etape.md) · [2.5.1 Suivi du débit](./graphique-suivi-debit.md) · [2.6 La liste des tickets](./produit-liste-tickets.md) · [2.9 Les réglages du produit — Réglages par défaut](./produit-reglages.md#reglages-par-defaut)
