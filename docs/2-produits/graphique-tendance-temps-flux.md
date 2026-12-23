---
id: graphique-tendance-temps-flux
slug: /graphique-tendance-temps-flux
title: "2.5.7 Tendance du temps de flux"
sidebar_label: "2.5.7 Tendance du temps de flux"
sidebar_position: 5.07
guide_version: "8.1"
video: N2VbI43rvPA
---

## À quoi sert ce graphique {#a-quoi-sert-ce-graphique}

La Tendance du temps de flux suit l’évolution du temps de flux sur la période, cycle par cycle : pour les tickets terminés pendant chaque cycle, une colonne montre les centiles 25 %, 50 %, 75 %, 85 % et 98 % et la moyenne. Un second graphique donne la part du temps de flux passée bloquée. Il répond à deux questions : les délais habituels et les délais longs évoluent-ils dans le même sens, et quelle part de ces délais vient des blocages ?

Il complète les autres graphiques du temps de flux : le [Nuage de points du temps de flux](./graphique-nuage-points-temps-flux.md) montre chaque ticket à sa date ; l’[Évolution du temps de flux](./graphique-evolution-temps-flux.md) résume chaque mois par une boîte, avec ses quartiles et ses extrêmes ; la [Carte XmR du temps de flux](./graphique-carte-xmr-temps-flux.md) dit si le processus est stable. La Tendance découpe la période en cycles de la durée de votre choix et suit, cycle après cycle, le délai médian, les délais longs (85 % et 98 %) et le poids des blocages.

## Pour qui {#pour-qui}

- **Product Owner, responsable de livraison** : vérifier, cycle après cycle, que le délai annoncé (le 85 % par exemple) reste tenable.
- **Scrum Master, coach agile** : suivre l’effet des actions d’amélioration sur les délais longs et sur les blocages, et en parler en rétrospective, au rythme des sprints.
- **Manager** : voir si un changement d’organisation ou de pratique a infléchi le temps de flux.

## Comment y accéder {#comment-y-acceder}

En-tête du produit › Graphiques › Tendance du temps de flux.

## Ce que vous voyez {#ce-que-vous-voyez}

<figure>

![La Tendance du temps de flux, avec le détail d’un cycle](/img/fiches/graphique-tendance-temps-flux/figure-50.png)

<figcaption>Figure 50 – La Tendance du temps de flux</figcaption>
</figure>

| Élément | Ce qu’il montre |
| --- | --- |
| Les colonnes | Une colonne par cycle (axe horizontal), sur le temps de flux en jours (axe vertical) des tickets terminés pendant le cycle. L’axe vertical prend le nom du temps mesuré, par exemple le temps de cycle. |
| Les tranches de couleur | Chaque colonne est découpée en tranches de centiles : 0–25 %, 25–50 %, 50–75 %, 75–85 % et 85–98 %. Le haut de chaque tranche est le centile du cycle : le haut de la tranche 25–50 % est la médiane, le haut de la colonne le 98 %. |
| Le trait Moyenne | La moyenne du temps de flux du cycle. |
| La légende | Les tranches et la moyenne. |
| La barre de navigation | Au-dessus du graphique, un aperçu de tous les cycles. |
| Sélection multiple | Au-dessus du graphique, l’interrupteur qui permet de lister les tickets de plusieurs cycles à la fois. |
| Part du temps de flux bloquée, par cycle | Sous le graphique, pour chaque cycle, la part de son temps de flux passée bloquée, avec la date de fin du cycle. La flèche à côté du titre replie ce graphique. |
| Le type de distribution | En bas, la forme de la distribution du temps de flux, qui indique si sa variabilité est maîtrisée. |
| Le panneau Filtres | À gauche : Période, Cycle, Première étape, Dernière étape, Temps de blocage, Grouper par, puis les filtres des tickets. La flèche ‹ replie le panneau. |

## Ce que vous pouvez faire {#ce-que-vous-pouvez-faire}

Les actions communes à tous les graphiques (filtrer, afficher le tableau, demander une analyse à Alice) sont décrites dans [2.5 Les graphiques](./produit-graphiques.md). Période, Première et Dernière étape, Temps de blocage et les filtres des tickets fonctionnent comme pour l’[Histogramme du temps de flux](./graphique-histogramme-temps-flux.md#ce-que-vous-pouvez-faire). La liste des tickets et la fiche détaillée d’un ticket fonctionnent comme pour le [Suivi du débit](./graphique-suivi-debit.md#ce-que-vous-pouvez-faire). Propres à ce graphique :

- **Choisir la durée des cycles** : dans Cycle, Hebdomadaire, Toutes les 2 semaines, Toutes les 3 semaines, Mensuel ou Annuel. Prenez par exemple la durée de vos sprints.
- **Lire le détail d’un cycle** : survolez sa colonne pour voir ses dates, son nombre de tickets, ses centiles 98 %, 85 %, 75 %, 50 % et 25 % en jours, sa moyenne et la part de son temps de flux passée bloquée.
- **Voir ce que coûtent les blocages** : avec Temps de blocage sur Exclu, le graphique porte la mention Hors blocage et un message donne le cycle où l’écart est le plus fort, avec son 85 % en temps total et hors blocage, et la part du temps de flux bloquée sur la période.
- **Grouper les tickets** : dans Grouper par, remplacez les centiles par Type de tickets, Priorité, Résolution, Feature, Version, Composant ou Label. Chaque colonne montre alors la moyenne du cycle, découpée selon la part de chaque groupe ; le survol donne, pour un groupe, sa part de la moyenne du cycle, sa propre moyenne et son nombre de tickets.
- **Zoomer sur quelques cycles** : faites glisser les poignées de la barre de navigation, ou la souris sur le graphique ; le bouton − revient à toute la période.
- **Lister les tickets d’un cycle** : cliquez sur sa colonne. La liste s’ouvre à droite, sous les dates du cycle et son nombre de tickets. Elle donne notamment pour chaque ticket son temps de flux, sa date de fin, son temps bloqué dans le flux et son temps hors blocage ; Colonnes en ajoute d’autres, et un bouton la détache dans une fenêtre que vous pouvez déplacer.
- **Voir le détail d’un ticket** : cliquez sur un ticket de la liste. Sa fiche détaillée donne ses temps, son efficience, son temps de blocage et son parcours étape par étape ; les flèches passent au ticket précédent ou suivant, et le bouton Ouvrir le ticket dans Jira l’ouvre dans Jira.
- **Lister les tickets de plusieurs cycles** : activez Sélection multiple, puis Maj + clic sur d’autres colonnes. La liste indique le nombre de colonnes sélectionnées et regroupe les tickets par cycle.
- **Comprendre le type de distribution** : cliquez sur le ⓘ à côté. Une fenêtre en explique les impacts et les actions recommandées.
- **Exporter le graphique** : le bouton … l’exporte en image (PNG, JPG, SVG ou PDF) ou en données (JSON, CSV, XLSX, HTML ou PDF), ou l’imprime (Imprimer) ; l’icône voisine l’affiche en plein écran.

<figure>

![Les tickets de trois cycles sélectionnés, regroupés par cycle](/img/fiches/graphique-tendance-temps-flux/figure-51.png)

<figcaption>Figure 51 – Les tickets de plusieurs cycles sélectionnés</figcaption>
</figure>

<figure>

![La fiche détaillée d’un ticket, avec l’infobulle du bouton Ouvrir le ticket dans Jira](/img/fiches/graphique-tendance-temps-flux/figure-52.png)

<figcaption>Figure 52 – La fiche détaillée d’un ticket</figcaption>
</figure>

## Comment le lire {#comment-le-lire}

Lisez le graphique en quatre temps :

1. **La médiane** : suivez le haut de la tranche 25–50 % de cycle en cycle. Il donne le délai habituel : s’il monte, l’équipe va plus lentement ; s’il descend, plus vite.
2. **Les délais longs** : suivez le haut des tranches 75–85 % et 85–98 %. Ce sont eux qui font les délais annoncés. Une colonne qui s’allonge par le haut alors que la médiane ne bouge pas signale quelques tickets très longs, pas un ralentissement général.
3. **La moyenne par rapport à la médiane** : un trait Moyenne bien au-dessus de la tranche 25–50 % révèle une longue traîne : quelques tickets très longs tirent la moyenne vers le haut.
4. **Les blocages** : comparez la colonne à la part du temps bloqué du même cycle. Un cycle long avec une forte part bloquée appelle à traiter les blocages plutôt qu’à accélérer le travail.

Tenez compte du nombre de tickets de chaque cycle, donné au survol : des centiles calculés sur quelques tickets disent peu de chose.

## Cas d’usage {#cas-dusage}

| Situation | Ce que montre le graphique | Ce qu’on en conclut |
| --- | --- | --- |
| L’équipe annonce ses délais avec le 85 %. | Le haut de la tranche 75–85 % monte depuis plusieurs cycles, alors que la médiane reste stable. | Le délai annoncé n’est plus tenable : chercher les tickets longs des derniers cycles et ce qui les a retenus, puis revoir le délai annoncé. |
| Un cycle sort nettement du lot. | Une colonne bien plus haute que les autres, avec une forte part du temps bloquée. | Des tickets restés longtemps bloqués ont été terminés ce cycle-là : ouvrir le cycle pour les trouver et en tirer une règle de gestion des blocages. |
| On veut savoir si les blocages font les délais. | Avec Temps de blocage sur Exclu, le message montre un 85 % bien plus bas hors blocage. | Les blocages pèsent lourd : les traiter réduira plus les délais que d’accélérer le travail lui-même. |
| On se demande quel type de ticket allonge les délais. | Avec Grouper par sur Type de tickets, un type occupe la plus grande part des colonnes les plus hautes. | Ce type de ticket est trop gros ou trop variable : le découper plus finement ou le suivre à part. |

## Signaux à surveiller {#signaux-a-surveiller}

| Signal | Ce qu’il peut indiquer |
| --- | --- |
| Une médiane qui monte plusieurs cycles de suite | Un temps de flux qui se dégrade : tickets plus gros, plus d’attente, trop de travail en cours. |
| Un 85 % ou un 98 % qui monte alors que la médiane est stable | Quelques tickets très longs : vieillissement du travail en cours, blocages non traités. |
| Un écart qui se creuse entre la médiane et le 98 % | Des délais de moins en moins prévisibles. |
| Une moyenne bien au-dessus de la médiane | Une longue traîne de tickets très longs. |
| Une forte part du temps bloquée | Des blocages qui durent : dépendances, attentes de validation, priorités qui changent. |
| Un cycle avec très peu de tickets | Des centiles peu fiables pour ce cycle. |

## L’analyse d’Alice {#lanalyse-dalice}

Sur ce graphique, Alice produit un rapport en plusieurs parties, qui reprend en tête la période, le flux mesuré, le cycle, les types de tickets et les filtres du graphique :

- **Synthèse** : le cycle, le nombre de cycles avec des tickets terminés, le nombre de tickets, le P50, le P85 et la moyenne, avec un commentaire d’ensemble.
- **Tendance des centiles** : pour le P50 et le P85, la direction (par exemple mitigée ou en dégradation), le premier et le dernier cycle avec des tickets, la variation, le meilleur et le pire cycle, puis un tableau par cycle (tickets, P50, P85, moyenne).
- **Dispersion** : l’évolution de l’écart entre le P98 et le P50, et le rapport entre la moyenne et le P50, avec leur interprétation.
- **Cycles atypiques** : les cycles qui se détachent (pic du P85 ou du P50, nette amélioration, moyenne très au-dessus de la médiane), avec leurs chiffres et un commentaire.
- **Cycles vides ou avec peu de tickets**.
- **Risques**, avec leur probabilité et leur impact, **Recommandations** classées par priorité, avec leur impact attendu, **Questions pour la rétrospective** et **Données manquantes**.

Le rapport se télécharge en HTML ou en PDF.

<figure>

![L’analyse d’Alice de la Tendance du temps de flux, avec la synthèse et la tendance des centiles](/img/fiches/graphique-tendance-temps-flux/figure-53.png)

<figcaption>Figure 53 – L’analyse d’Alice de la Tendance du temps de flux</figcaption>
</figure>

**Exemple.** Sur 14 cycles de deux semaines, Alice relève une dynamique contrastée : le P50 passe de 19 à 16 jours (−16 %), sans direction claire, mais le P85 se dégrade de 42 à 63 jours (+50 %), avec un pic à 281 jours sur un cycle. Elle juge que la dispersion s’élargit : le rapport entre la moyenne et le P50 atteint 1,96 sur la période. Elle signale quatre cycles atypiques, dont un pic du P85 dû à la sortie de tickets très anciens et un cycle de nette amélioration. Elle y voit trois risques : une dégradation du SLE, un vieillissement non maîtrisé des encours et une prévisibilité instable selon le type de travail. Elle recommande de mettre sous contrôle l’âge des éléments en cours, d’instaurer une politique explicite de gestion des blocages et de découper plus finement les stories.

**Comment s’en servir.** Partez de la synthèse, puis confrontez la tendance des centiles et la dispersion au tableau [Signaux à surveiller](#signaux-a-surveiller). Ouvrez les cycles atypiques pour voir leurs tickets, et décidez avec l’équipe s’il s’agit d’un événement ponctuel ou d’une tendance. Les questions pour la rétrospective sont un bon point de départ pour cette discussion.

## Bon à savoir {#bon-a-savoir}

- Chaque colonne résume un cycle : pour voir les tickets un par un et leur date, ouvrez le [Nuage de points du temps de flux](./graphique-nuage-points-temps-flux.md) ; pour les quartiles et les extrêmes de chaque mois, l’[Évolution du temps de flux](./graphique-evolution-temps-flux.md) ; pour savoir si le processus est stable, la [Carte XmR du temps de flux](./graphique-carte-xmr-temps-flux.md).
- Seuls les tickets terminés sont comptés, dans le cycle de leur fin. Un ticket en cours depuis longtemps n’apparaît pas encore : suivez-le avec le [Vieillissement](./graphique-vieillissement.md).
- Avec Temps de blocage sur Exclu, le temps de flux hors blocage est une projection : il n’alimente ni le niveau de service attendu, ni la prévision, ni les cartes du tableau de bord.
- Les temps de flux sont comptés en jours ouvrés, selon le calendrier du produit : voir [2.9 Les réglages du produit](./produit-reglages.md).
- Les valeurs proposées à l’ouverture du graphique (période, étapes, filtres) viennent des réglages par défaut du produit : voir [2.9 Les réglages du produit — Réglages par défaut](./produit-reglages.md#reglages-par-defaut).
- En mode Tableau, chaque colonne est un cycle, désigné par sa date de fin : ses centiles 25 %, 50 %, 75 %, 85 % et 98 %, sa moyenne, son nombre de tickets et la part de son temps bloquée. Le bouton Graphique revient au graphique.

## Voir aussi {#voir-aussi}

[2.5 Les graphiques](./produit-graphiques.md) · [2.5.4 Nuage de points du temps de flux](./graphique-nuage-points-temps-flux.md) · [2.5.5 Évolution du temps de flux](./graphique-evolution-temps-flux.md) · [2.5.6 Carte XmR du temps de flux](./graphique-carte-xmr-temps-flux.md) · [2.5.8 Flux par étape](./graphique-flux-par-etape.md) · [2.6 La liste des tickets](./produit-liste-tickets.md) · [2.9 Les réglages du produit — Réglages par défaut](./produit-reglages.md#reglages-par-defaut)
