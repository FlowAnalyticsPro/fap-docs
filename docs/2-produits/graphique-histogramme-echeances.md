---
id: graphique-histogramme-echeances
slug: /graphique-histogramme-echeances
title: "2.5.16 Histogramme des échéances"
sidebar_label: "2.5.16 Histogramme des échéances"
sidebar_position: 5.16
guide_version: "8.1"
video: xMBFrvAMHLM
---

## À quoi sert ce graphique {#a-quoi-sert-ce-graphique}

L’Histogramme des échéances montre la répartition des écarts entre la date promise et la date de fin : combien de tickets ont 5 jours d’avance, combien sont à l’heure, combien ont 3 ou 22 jours de retard. Il répond à deux questions : quelle part des échéances est tenue, et de combien de jours s’en écarte-t-on habituellement ?

Il complète le [Nuage de points des échéances](./graphique-nuage-points-echeances.md), qui place chaque écart à sa date d’échéance. L’histogramme oublie la date et additionne les tickets de même écart, toutes échéances confondues. Vous y voyez d’un coup d’œil la forme de la répartition : où se concentrent les tickets, jusqu’où va la traîne des retards, et quel écart revient souvent. Pour savoir quelle échéance a été manquée, revenez au nuage de points.

Il compte aussi les tickets encore ouverts, alors que le nuage de points s’en tient aux tickets terminés. Pour un ticket ouvert, l’écart est mesuré jusqu’à aujourd’hui : un écart négatif est le temps qui reste, pas une avance. Pour juger seulement les échéances déjà jouées, ne gardez que les étapes terminées dans le filtre Étape(s).

## Pour qui {#pour-qui}

- **Product Owner, responsable de livraison** : savoir quelle marge ajouter à une date avant de l’annoncer.
- **Équipe, Scrum Master, coach agile** : repérer les retards qui se répètent, ouvrir les tickets concernés et en parler en rétrospective.
- **Manager** : vérifier que les échéances sont réalistes, ni trop serrées, ni fixées avec des mois d’avance.

## Comment y accéder {#comment-y-acceder}

En-tête du produit › Graphiques › Histogramme des échéances.

## Ce que vous voyez {#ce-que-vous-voyez}

<figure>

![L’Histogramme des échéances sur toute la période, avec le détail de la barre à 5 jours d’avance : 6 tickets](/img/fiches/graphique-histogramme-echeances/figure-95.png)

<figcaption>Figure 95 – L’Histogramme des échéances</figcaption>
</figure>

| Élément | Ce qu’il montre |
| --- | --- |
| Les barres | Une barre par écart, en jours ouvrés (axe horizontal, Écart échéance) : sa hauteur est le nombre de tickets qui ont cet écart (axe vertical, Tickets), rappelé au-dessus. À gauche de zéro, les tickets sont en avance ; à droite, en retard. |
| Les couleurs | Vert : en avance. Jaune : le jour même. Orange : quelques jours de retard. Rouge : un retard plus important. Ce sont les couleurs du Nuage de points des échéances. |
| Les lignes 25 %, 50 %, 75 %, 85 % et 98 % | Les centiles de l’écart : 85 % des tickets ont au plus l’écart de la ligne 85 %. La valeur en jours n’est pas écrite : elle se lit sur l’axe horizontal. |
| La barre de navigation | Au-dessus du graphique, un aperçu de tous les écarts. |
| Sélection multiple | Au-dessus du graphique, l’interrupteur qui permet de lister les tickets de plusieurs barres à la fois. |
| Le panneau Filtres | À gauche : Période, Étape(s) et Bloqué, puis les filtres des tickets. La flèche ‹ replie le panneau. |

## Ce que vous pouvez faire {#ce-que-vous-pouvez-faire}

Les actions communes à tous les graphiques (filtrer, afficher le tableau, demander une analyse à Alice) sont décrites dans [2.5 Les graphiques](./produit-graphiques.md). La liste des tickets et la fiche détaillée d’un ticket fonctionnent comme pour le [Suivi du débit](./graphique-suivi-debit.md#ce-que-vous-pouvez-faire). Propres à ce graphique :

- **Choisir la période** : une période prédéfinie, de La semaine dernière à 6 derniers mois, Tout, ou Définir… pour choisir les dates.
- **Choisir les étapes** avec Étape(s) : seuls les tickets qui se trouvent dans les étapes choisies sont comptés. Toutes et Aucune, au-dessus de la liste, cochent ou vident tout d’un clic. Ne gardez que les étapes terminées pour mesurer les échéances tenues, ou que les autres pour voir où en sont les tickets ouverts.
- **Isoler les tickets bloqués** avec Bloqué, pour voir s’ils pèsent dans les retards.
- **Lire le détail d’une barre** : survolez-la. L’écart s’affiche sur l’axe, le nombre de tickets dans une bulle.
- **Zoomer sur une plage d’écarts** : faites glisser les poignées de la barre de navigation, ou la souris sur le graphique ; le bouton − revient à l’ensemble.
- **Lister les tickets d’une barre** : cliquez dessus. La liste s’ouvre à droite, sous l’écart de la barre et le nombre de tickets. Elle donne pour chaque ticket son écart à l’échéance et sa date d’échéance ; Colonnes en ajoute d’autres, comme le type de tickets, la date de fin, le temps de cycle ou le blocage. Les étiquettes Bug, Story et Task, avec leur nombre, filtrent la liste d’un clic.
- **Détacher la liste** : affichez-la dans une fenêtre flottante, à déplacer, agrandir ou réduire. Elle reste ouverte quand vous cliquez sur une autre barre.
- **Lister les tickets de plusieurs barres** : activez Sélection multiple, ou utilisez Maj + clic. La liste indique le nombre de colonnes sélectionnées et regroupe les tickets par écart.
- **Voir le détail d’un ticket** : cliquez sur un ticket de la liste. Sa fiche rappelle son échéance et son écart, par exemple « 30/09/2026 (+20 j) » ; les flèches passent au ticket précédent ou suivant, et le bouton Ouvrir le ticket dans Jira l’ouvre dans Jira.
- **Exporter le graphique** : le bouton … l’exporte en image (PNG, JPG, SVG ou PDF) ou en données (JSON, CSV, XLSX, HTML ou PDF), ou l’imprime (Imprimer) ; l’icône voisine l’affiche en plein écran.

Les réglages du panneau Filtres s’appliquent avec le bouton Appliquer ; RÀZ filtres revient aux valeurs par défaut.

<figure>

![La liste des neuf tickets d’une barre, à 22 jours de retard, dans une fenêtre flottante au-dessus du graphique](/img/fiches/graphique-histogramme-echeances/figure-96.png)

<figcaption>Figure 96 – Les tickets d’une barre, dans une fenêtre flottante</figcaption>
</figure>

<figure>

![Les douze tickets de quatre barres sélectionnées, regroupés par écart](/img/fiches/graphique-histogramme-echeances/figure-97.png)

<figcaption>Figure 97 – Les tickets de quatre barres sélectionnées</figcaption>
</figure>

<figure>

![La fiche détaillée d’un ticket, avec l’infobulle du bouton Ouvrir le ticket dans Jira](/img/fiches/graphique-histogramme-echeances/figure-98.png)

<figcaption>Figure 98 – La fiche détaillée d’un ticket</figcaption>
</figure>

## Comment le lire {#comment-le-lire}

Lisez l’histogramme en quatre temps :

1. **Le zéro** : comparez ce qui est à gauche, en avance, et à droite, en retard. La première ligne de centile à droite de zéro dit quelle part des tickets déborde peu, et de combien.
2. **Les sommets** : la barre la plus haute donne l’écart le plus fréquent. Vérifiez d’abord s’il s’agit de tickets terminés ou de tickets ouverts dont l’échéance approche.
3. **La traîne à droite** : les barres rouges isolées sont les plus gros retards. Elles ne comptent souvent qu’un ticket : ouvrez-les une par une.
4. **La traîne à gauche** : des tickets terminés avec des semaines d’avance montrent des échéances fixées trop loin.

Prenons la figure 95, au 28 décembre. Elle compte 180 tickets : 130 à gauche de zéro, 13 le jour même et 37 en retard, soit près de quatre tickets sur cinq à l’heure ou en avance. La ligne 75 % est à zéro et la ligne 85 % à 3 jours, comme sur le Nuage de points des échéances.

La barre la plus haute, 28 tickets à −3 jours, ne montre pas une équipe qui finit trois jours plus tôt. Le 31 décembre est à trois jours ouvrés du 28 : ce sont surtout des tickets encore ouverts, à finir avant la fin de l’année. Retirez l’étape Ready dans Étape(s) et la barre tombe à 20 tickets : 8 d’entre eux n’étaient même pas commencés.

À droite, 17 retards ne dépassent pas 7 jours, mais 20 vont de 13 à 126 jours. Neuf tickets ont exactement le même retard, 22 jours, sur la même échéance du 30 septembre : ils sont sortis ensemble, et leur cause est sans doute commune. La dernière barre, à 126 jours, n’existe pas sur le nuage de points : c’est un ticket promis pour le 30 juin et toujours ouvert. Son retard grandit chaque jour.

À gauche enfin, 17 tickets ont 53 jours d’avance. Un tel écart parle de l’échéance plus que du travail : elle était sans doute posée en fin de trimestre, sans lien avec la durée des tickets.

## Cas d’usage {#cas-dusage}

| Situation | Ce que montre le graphique | Ce qu’on en conclut |
| --- | --- | --- |
| On cherche la marge à ajouter aux dates annoncées. | Sur les étapes terminées, la ligne 85 % est à 3 jours. | Avec 3 jours ouvrés de marge, 85 % des échéances auraient été tenues. |
| On veut savoir si les retards sont petits ou graves. | Des barres orange serrées contre zéro, et quelques barres rouges loin à droite. | Deux problèmes différents : un léger débordement courant, et des cas isolés à traiter un par un. |
| Un même retard revient souvent. | Une barre rouge nettement plus haute que ses voisines. | Une livraison par lot ou une attente commune : lister ces tickets et comparer leurs étapes. |
| La fin du trimestre approche. | Avec les seules étapes non terminées, une barre haute juste à gauche de zéro. | C’est le travail à finir dans les prochains jours : si l’équipe n’en termine pas autant d’habitude, renégocier des dates dès maintenant. |
| Des tickets promis semblent oubliés. | Avec les seules étapes non terminées, des barres loin à droite. | Des échéances dépassées sur des tickets ouverts : les terminer, changer leur date ou les abandonner. |

## Signaux à surveiller {#signaux-a-surveiller}

| Signal | Ce qu’il peut indiquer |
| --- | --- |
| Une longue traîne à droite | Des blocages, des dépendances, ou des tickets ouverts dont personne n’a revu l’échéance. |
| Un second sommet du côté des retards | Une cause qui se répète : une mise en production décalée, une validation qui attend. |
| Une longue traîne à gauche | Des échéances fixées avec trop de marge, ou des tickets avancés sans rapport avec leur date. |
| Une barre très haute juste avant zéro | Beaucoup de tickets attendus à la même date, tous à finir en même temps. |
| La ligne 50 % à droite de zéro | Plus d’un ticket sur deux en retard : les échéances ne sont plus crédibles. |
| Un grand écart entre les lignes 85 % et 98 % | Des retards rares mais très longs : une marge ne suffit pas, il faut les traiter à part. |
| Très peu de barres | Peu de tickets portent une échéance dans Jira : ne concluez pas pour toute l’équipe. |

## L’analyse d’Alice {#lanalyse-dalice}

Sur ce graphique, Alice décrit la forme de la répartition : où se regroupent les tickets, quels écarts sont absents et si les échéances sont bien calibrées. Son rapport rappelle en tête la période, les types de tickets et les filtres. Si la période du graphique est plus longue, une note précise que l’analyse est limitée aux 3 derniers mois. Le rapport comprend :

- **Synthèse** : la part des tickets à l’heure, l’écart médian et le point principal à retenir.
- **Distribution des écarts** : la liste des écarts avec leur nombre de tickets, les groupes de valeurs (Clusters identifiés) et les intervalles vides (Trous dans la distribution).
- **Analyse des percentiles** : les valeurs P25, P50, P75, P85 et P98, leur interprétation, et les tickets au-delà du P98.
- **Calibration des dates d’échéance** : un verdict sur la façon dont les dates sont fixées, le nombre de tickets terminés avec plus de 20 jours d’avance et la base proposée pour un engagement (Base SLE retard, au P85).
- **Risques identifiés**, avec leur probabilité et leur impact, **Questions de rétrospective** et **Limites de l’analyse**. Dans l’exemple ci-dessous, le rapport ne contient pas de recommandations.

Le rapport se télécharge en HTML ou en PDF.

<figure>

![L’analyse d’Alice de l’Histogramme des échéances, avec la distribution des écarts, les groupes et les trous](/img/fiches/graphique-histogramme-echeances/figure-99.png)

<figcaption>Figure 99 – L’analyse d’Alice de l’Histogramme des échéances</figcaption>
</figure>

**Exemple.** Sur les 3 derniers mois du graphique de la figure 95, Alice annonce 85 tickets, dont 72,9 % à l’heure, avec un écart médian de −3 jours. Elle distingue quatre groupes : les grandes avances, les tickets proches de l’échéance, un groupe autour de 22 jours de retard et des retards de 59 à 126 jours. Elle juge la calibration des dates mitigée et relève trois risques, dont la dérive qui se répète à 22 jours de retard. En rétrospective, elle demande ce qui explique ces neuf tickets livrés avec exactement le même retard.

**Comment s’en servir.** Partez des groupes, puis ouvrez les barres correspondantes sur le graphique. Vérifiez les chiffres avant de les citer, car dans l’exemple le rapport mélange deux périodes :

- La synthèse et les groupes portent sur 85 tickets, mais la liste des écarts en totalise 180 : c’est toute la période du graphique. Le groupe des grandes avances, par exemple, annonce 10 tickets là où la liste en compte 59.
- Le tableau des percentiles porte lui aussi sur toute la période : P85 à 3 jours, contre 22 jours dans la synthèse et dans la carte Base SLE retard. Pour fixer une marge, relevez la ligne 85 % sur le graphique, avec la période et les étapes de votre choix.
- Dans la liste des écarts et dans le tableau, les avances portent le même signe + que les retards. Dans la liste, c’est la couleur qui les distingue : vert pour l’avance, rouge pour le retard.
- Certains trous n’en sont pas : Alice en voit un entre 31 et 21 jours d’avance, alors que sa liste y compte 8 tickets.
- Elle décrit les tickets à −3 jours comme terminés, alors que la plupart sont encore ouverts.

Confrontez enfin le rapport au tableau [Signaux à surveiller](#signaux-a-surveiller), et parlez-en avec l’équipe à partir des questions de rétrospective.

## Bon à savoir {#bon-a-savoir}

- Seuls les tickets qui ont une date d’échéance dans Jira apparaissent.
- L’écart est compté en jours ouvrés, comme sur le Nuage de points des échéances : 22 jours de retard sur le 30 septembre mènent au 30 octobre, soit 30 jours calendaires.
- Le Nuage de points des échéances ne compte que les tickets terminés. Pour comparer les deux graphiques, ne gardez que les étapes terminées dans Étape(s).
- Tant que des tickets ouverts sont comptés, le graphique change chaque jour, même si rien ne bouge dans Jira : leur écart augmente d’un jour à chaque jour ouvré.
- L’infobulle ⓘ parle d’une répartition selon les dates d’échéance. L’axe montre bien l’écart à l’échéance, pas la date.
- Sur les barres étroites, un nombre de deux chiffres est coupé (« 1… ») : survolez la barre, zoomez ou passez en mode Tableau pour le lire.
- En mode Tableau, chaque colonne est un écart : les jours depuis la date d’échéance et le nombre de tickets.
- Les valeurs proposées à l’ouverture du graphique viennent des réglages par défaut du produit : voir [2.9 Les réglages du produit — Réglages par défaut](./produit-reglages.md#reglages-par-defaut).

## Voir aussi {#voir-aussi}

[2.5 Les graphiques](./produit-graphiques.md) · [2.5.15 Nuage de points des échéances](./graphique-nuage-points-echeances.md) · [2.5.3 Histogramme du temps de flux](./graphique-histogramme-temps-flux.md) · [2.5.10 Vieillissement](./graphique-vieillissement.md) · [2.5.8 Flux par étape](./graphique-flux-par-etape.md) · [2.6 La liste des tickets](./produit-liste-tickets.md) · [2.9 Les réglages du produit — Réglages par défaut](./produit-reglages.md#reglages-par-defaut)
