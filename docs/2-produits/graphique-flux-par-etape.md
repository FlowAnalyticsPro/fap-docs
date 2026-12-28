---
id: graphique-flux-par-etape
slug: /graphique-flux-par-etape
title: "2.5.8 Flux par étape"
sidebar_label: "2.5.8 Flux par étape"
sidebar_position: 5.08
guide_version: "8.1"
video: BjIF5LtF18c
---

## À quoi sert ce graphique {#a-quoi-sert-ce-graphique}

Le Flux par étape montre le temps que passent dans chaque étape du flux d’activité les tickets terminés sur la période. Pour chaque étape, une colonne donne les centiles 25 %, 50 %, 75 %, 85 % et 98 % et la moyenne de ce temps ; les étapes d’attente sont signalées. Un second graphique, Part du temps bloquée, par étape, donne pour chaque étape la part de son temps passée bloquée. Ensemble, ils répondent à deux questions : dans quelle étape le temps se perd-il, et cette étape travaille-t-elle, attend-elle ou est-elle bloquée ?

Il complète les autres graphiques du temps de flux : l’[Histogramme du temps de flux](./graphique-histogramme-temps-flux.md) et le [Nuage de points du temps de flux](./graphique-nuage-points-temps-flux.md) montrent le temps de flux de bout en bout, ticket par ticket ; la [Tendance du temps de flux](./graphique-tendance-temps-flux.md) suit son évolution cycle après cycle. Le Flux par étape découpe ce temps selon les étapes pour désigner le goulot d’étranglement. Le [Flux d’efficience](./graphique-flux-efficience.md), lui, rapporte le temps de travail actif au temps total.

## Pour qui {#pour-qui}

- **Scrum Master, coach agile** : repérer l’étape qui ralentit le flux et en parler avec l’équipe en rétrospective.
- **Product Owner, responsable de livraison** : comprendre de quoi sont faits les délais annoncés, et sur quelle étape agir pour les réduire.
- **Manager** : voir où l’attente et les blocages s’accumulent, et vérifier l’effet d’un changement d’organisation sur une étape.

## Comment y accéder {#comment-y-acceder}

En-tête du produit › Graphiques › Flux par étape.

## Ce que vous voyez {#ce-que-vous-voyez}

<figure>

![Le Flux par étape, avec le détail d’une étape, et sous lui la Part du temps bloquée, par étape](/img/fiches/graphique-flux-par-etape/figure-54.png)

<figcaption>Figure 54 – Le Flux par étape</figcaption>
</figure>

**Le graphique Flux par étape**

| Élément | Ce qu’il montre |
| --- | --- |
| Les colonnes | Une colonne par étape du flux, dans l’ordre du flux (axe horizontal), sur le temps passé dans l’étape, en jours (axe vertical). L’axe vertical prend le nom du temps mesuré, par exemple le temps de cycle. |
| Les tranches de couleur | Chaque colonne est découpée en tranches de centiles : 0–25 %, 25–50 %, 50–75 %, 75–85 % et 85–98 %. Le haut de chaque tranche est le centile de l’étape : le haut de la tranche 25–50 % est la médiane, le haut de la colonne le 98 %. |
| Le trait Moyenne | Le temps moyen passé dans l’étape. Un ticket qui n’est pas passé par l’étape compte pour 0 dans sa moyenne. |
| Les étapes d’attente | Le fond hachuré et la mention Attente au-dessus de la colonne, le nom de l’étape en italique : les étapes inactives du flux, À faire ou En cours inactives. |
| La légende | Les tranches, la moyenne et les deux types d’étape d’attente : Attente – À faire et Attente – En cours, inactive. |
| La barre de navigation | Au-dessus du graphique, un aperçu de toutes les étapes. |
| Sélection multiple | Au-dessus du graphique, l’interrupteur qui permet de lister les tickets de plusieurs étapes à la fois. |
| Le panneau Filtres | À gauche : Période, Étape(s), Temps de blocage, Grouper par, Étapes d’attente, puis les filtres des tickets. La flèche ‹ replie le panneau. |

<figure>

![La Part du temps bloquée, par étape](/img/fiches/graphique-flux-par-etape/figure-55.png)

<figcaption>Figure 55 – La Part du temps bloquée, par étape</figcaption>
</figure>

**Le graphique Part du temps bloquée, par étape**

| Élément | Ce qu’il montre |
| --- | --- |
| Les barres | Une barre par étape, alignée sur la colonne du graphique du dessus : la part du temps passé dans l’étape pendant laquelle les tickets étaient bloqués, en pourcentage. |
| La flèche | À droite du titre, elle replie ce graphique. |

## Ce que vous pouvez faire {#ce-que-vous-pouvez-faire}

Les actions communes à tous les graphiques (filtrer, afficher le tableau, demander une analyse à Alice) sont décrites dans [2.5 Les graphiques](./produit-graphiques.md). Période, Temps de blocage et les filtres des tickets fonctionnent comme pour l’[Histogramme du temps de flux](./graphique-histogramme-temps-flux.md#ce-que-vous-pouvez-faire). La liste des tickets et la fiche détaillée d’un ticket fonctionnent comme pour le [Suivi du débit](./graphique-suivi-debit.md#ce-que-vous-pouvez-faire). Propres à ce graphique :

- **Choisir les étapes affichées** : dans Étape(s), retirez une étape ou ajoutez-en une, à faire ou en cours ; Toutes et Aucune sélectionnent ou retirent toutes les étapes.
- **Distinguer les étapes d’attente** : l’interrupteur Étapes d’attente signale les étapes inactives du flux (À faire, En cours inactives), comme dans le calcul de l’efficience. Désactivé, toutes les étapes s’affichent de la même façon.
- **Lire le détail d’une étape** : survolez sa colonne pour voir ses centiles 98 %, 85 %, 75 %, 50 % et 25 % en jours et sa moyenne, et, pour une étape d’attente, son type.
- **Voir ce que coûtent les blocages** : avec Temps de blocage sur Exclu, le graphique porte la mention Hors blocage et un message donne l’étape la plus touchée, avec la part de son temps moyen passée bloquée.
- **Grouper les tickets** : dans Grouper par, remplacez les centiles par Type de tickets, Priorité, Résolution, Feature, Version, Composant ou Label. Chaque colonne vaut alors la moyenne de l’étape, découpée selon la part de chaque groupe ; le survol donne la moyenne de l’étape, la part du groupe dans cette moyenne, la moyenne du groupe et le nombre de tickets passés par l’étape.
- **Afficher une carte de chaleur** : le bouton Carte de chaleur montre les mêmes valeurs dans une grille, une colonne par étape et une ligne par centile et pour la moyenne (ou par groupe) ; plus la case est foncée, plus le temps est long. Le bouton Colonnes revient aux colonnes.
- **Zoomer sur quelques étapes** : faites glisser les poignées de la barre de navigation, ou la souris sur le graphique ; le bouton − revient à toutes les étapes.
- **Lister les tickets d’une étape** : cliquez sur sa colonne, ou sur une case de la carte de chaleur. La liste s’ouvre à droite, sous le nom de l’étape et son nombre de tickets. Elle donne notamment pour chaque ticket son temps de flux, sa date de fin, son temps bloqué dans le flux et son temps hors blocage ; Colonnes en ajoute d’autres, et un bouton la détache dans une fenêtre que vous pouvez déplacer.
- **Voir le détail d’un ticket** : cliquez sur un ticket de la liste. Sa fiche détaillée donne ses temps, son efficience, son temps de blocage et son parcours étape par étape ; les flèches passent au ticket précédent ou suivant, et le bouton Ouvrir le ticket dans Jira l’ouvre dans Jira.
- **Lister les tickets de plusieurs étapes** : activez Sélection multiple, puis Maj + clic sur d’autres colonnes. La liste indique le nombre de colonnes sélectionnées et regroupe les tickets par étape.
- **Exporter le graphique** : le bouton … l’exporte en image (PNG, JPG, SVG ou PDF) ou en données (JSON, CSV, XLSX, HTML ou PDF), ou l’imprime (Imprimer) ; l’icône voisine l’affiche en plein écran.

<figure>

![La carte de chaleur, avec le détail d’une étape](/img/fiches/graphique-flux-par-etape/figure-56.png)

<figcaption>Figure 56 – La carte de chaleur</figcaption>
</figure>

<figure>

![Le Flux par étape hors blocage, groupé par priorité, avec le message sur l’étape la plus touchée](/img/fiches/graphique-flux-par-etape/figure-57.png)

<figcaption>Figure 57 – Hors blocage, groupé par priorité</figcaption>
</figure>

<figure>

![Les tickets de trois étapes sélectionnées, regroupés par étape](/img/fiches/graphique-flux-par-etape/figure-58.png)

<figcaption>Figure 58 – Les tickets de plusieurs étapes sélectionnées</figcaption>
</figure>

<figure>

![La fiche détaillée d’un ticket, avec l’infobulle du bouton Ouvrir le ticket dans Jira](/img/fiches/graphique-flux-par-etape/figure-59.png)

<figcaption>Figure 59 – La fiche détaillée d’un ticket</figcaption>
</figure>

## Comment le lire {#comment-le-lire}

Lisez les deux graphiques ensemble, en quatre temps :

1. **L’étape la plus longue** : repérez la colonne dont la moyenne est la plus haute. C’est l’étape qui pèse le plus dans le temps de flux, le premier candidat au goulot d’étranglement.
2. **La médiane et les délais longs** : dans chaque colonne, comparez le haut de la tranche 25–50 % (la médiane) au haut de la colonne (le 98 %). Une médiane basse avec une colonne très haute signale une étape que la plupart des tickets traversent vite, mais où quelques-uns restent très longtemps.
3. **L’attente** : une étape d’attente haute montre des tickets qui attendent la suite plutôt qu’ils ne sont travaillés. Le levier est alors le passage de relais entre les étapes, pas la capacité.
4. **Les blocages** : regardez la barre de la même étape dans la Part du temps bloquée. Une étape longue avec une forte part bloquée appelle à traiter les blocages plutôt qu’à accélérer le travail.

Tenez compte du nombre de tickets passés par chaque étape, donné par la liste et par le tableau : les centiles d’une étape traversée par peu de tickets disent peu de chose.

## Cas d’usage {#cas-dusage}

| Situation | Ce que montre le graphique | Ce qu’on en conclut |
| --- | --- | --- |
| Les délais s’allongent sans raison apparente. | Une étape a une moyenne nettement plus haute que les autres. | Cette étape est le goulot : y limiter le travail en cours et y concentrer l’aide de l’équipe. |
| L’équipe pense manquer de bras. | Le temps se concentre dans une étape d’attente, avant ou après une étape de travail. | Le problème vient de l’attente, pas de la capacité : revoir le passage de relais entre ces étapes. |
| Une étape active a une médiane très basse et un 98 % très haut. | La plupart des tickets la traversent vite, quelques-uns y restent des semaines. | Une attente ou des retours en arrière sont cachés dans cette étape : ouvrir ses tickets les plus longs, et envisager une étape d’attente explicite. |
| On se demande si les blocages font les délais. | La Part du temps bloquée est forte sur une étape ; avec Temps de blocage sur Exclu, sa colonne baisse nettement. | Les blocages se concentrent dans cette étape : en chercher la cause (dépendance, validation externe) et se donner une règle de traitement. |
| On veut savoir quel type de ticket ralentit une étape. | Avec Grouper par sur Type de tickets, un type occupe la plus grande part de la colonne de l’étape. | Ce type de ticket est trop gros ou mal préparé pour cette étape : le découper ou le préparer autrement. |

## Signaux à surveiller {#signaux-a-surveiller}

| Signal | Ce qu’il peut indiquer |
| --- | --- |
| Une étape qui concentre la plus grande part du temps | Un goulot : trop de travail en cours, une compétence rare, une dépendance externe. |
| Une étape d’attente plus haute que les étapes de travail | Des files d’attente entre les étapes : passages de relais, validations, priorités qui changent. |
| Un 98 % très au-dessus de la médiane dans une étape | Une étape imprévisible : quelques tickets oubliés, bloqués ou trop gros. |
| Une moyenne bien au-dessus de la médiane | Une longue traîne : quelques tickets très longs tirent la moyenne vers le haut. |
| Une forte part du temps bloquée sur une étape | Des blocages qui durent : dépendances, attentes de validation, environnements indisponibles. |
| Une médiane à 0 jour dans une étape | Une étape que plus de la moitié des tickets sautent : un flux qui ne reflète pas la pratique de l’équipe. |

## L’analyse d’Alice {#lanalyse-dalice}

Sur ce graphique, Alice analyse le temps passé dans chaque étape. Son rapport reprend en tête la période, les étapes analysées, le temps de cycle total (la somme des moyennes des étapes), les types de tickets et les filtres. Si la période choisie est plus longue, une note précise que l’analyse porte au plus sur les 3 derniers mois. Le rapport comprend :

- **Synthèse** : le temps total moyen, l’efficience apparente et un commentaire d’ensemble sur la répartition du temps entre les étapes.
- **Flux d’efficience** : un verdict, le temps de cycle total, le temps actif, le temps d’attente, l’efficience du flux et la répartition du temps de cycle entre actif et attente, avec leur interprétation.
- **Le goulot** : l’étape la plus longue, avec son temps moyen, sa part du total, sa médiane (P50) et son type, actif ou en attente.
- **Détail par étape du workflow** : la répartition proportionnelle du temps de cycle, puis un tableau par étape (type, moyenne, P50, écart entre la moyenne et le P50, part, moyenne par type de ticket) et des alertes sur les étapes atypiques.
- **Risques identifiés**, avec leur probabilité et leur impact, **Recommandations** classées par priorité, avec leur impact attendu et l’étape visée, **Qu’est-ce qu’un SLE ?**, **Questions de rétrospective** et **Limites de l’analyse**.

Le rapport se télécharge en HTML ou en PDF.

<figure>

![L’analyse d’Alice du Flux par étape, avec la synthèse et le flux d’efficience](/img/fiches/graphique-flux-par-etape/figure-60.png)

<figcaption>Figure 60 – L’analyse d’Alice du Flux par étape</figcaption>
</figure>

**Exemple.** Sur les 3 derniers mois, Alice relève un temps total moyen de 27,20 jours et une efficience apparente excellente, de 96,66 %, car les étapes d’attente explicites restent très brèves. Mais le flux est très déséquilibré : deux étapes actives, le développement (12,42 jours) et la revue de code (9,62 jours), font à elles deux 81 % du temps. Elle désigne le développement comme goulot important (45,7 % du temps). Elle signale surtout une revue de code bimodale : une médiane de 0,07 jour, une moyenne de 9,62 jours et un 98 % de 80,03 jours, signe d’attentes ou de boucles de retravail cachées dans une étape active. Elle y voit trois risques : une attente passive cachée en revue de code, une forte imprévisibilité sur un type de ticket et un contournement des étapes de test et de validation. Elle recommande un accord d’équipe sur le délai de prise en revue, le découpage des tickets les plus gros et des règles de passage claires pour le test et la validation.

**Comment s’en servir.** Partez de la synthèse et du goulot, puis confrontez le détail par étape au tableau [Signaux à surveiller](#signaux-a-surveiller). Ouvrez les étapes qu’Alice signale pour voir leurs tickets les plus longs, et vérifiez dans la Part du temps bloquée si les blocages y sont pour quelque chose. Les questions de rétrospective sont un bon point de départ pour en parler avec l’équipe.

## Bon à savoir {#bon-a-savoir}

- Le graphique mesure le temps passé dans chaque étape : pour le temps de flux de bout en bout, ticket par ticket, ouvrez le [Nuage de points du temps de flux](./graphique-nuage-points-temps-flux.md) ; pour son évolution dans le temps, la [Tendance du temps de flux](./graphique-tendance-temps-flux.md).
- Seuls les tickets terminés sur la période sont comptés. Un ticket en cours depuis longtemps n’apparaît pas encore : suivez-le avec le [Vieillissement](./graphique-vieillissement.md).
- Les étapes d’attente sont celles que FAP considère comme inactives pour le calcul de l’efficience. Une attente qui se passe dans une étape active (un ticket en revue que personne ne regarde) n’y apparaît pas comme telle : un grand écart entre la médiane et le 98 % d’une étape active en est souvent le signe.
- Avec Temps de blocage sur Exclu, le temps hors blocage est une projection : il n’alimente ni le niveau de service attendu, ni la prévision, ni les cartes du tableau de bord.
- Les temps sont comptés en jours ouvrés, selon le calendrier du produit : voir [2.9 Les réglages du produit](./produit-reglages.md).
- Les valeurs proposées à l’ouverture du graphique (période, étapes, filtres) viennent des réglages par défaut du produit : voir [2.9 Les réglages du produit — Réglages par défaut](./produit-reglages.md#reglages-par-defaut).
- En mode Tableau, chaque colonne est une étape : son type (actif ou attente), ses centiles 25 %, 50 %, 75 %, 85 % et 98 %, sa moyenne, le nombre de tickets bloqués dans l’étape, le nombre de tickets passés par l’étape et le nombre de tickets de la période. Le bouton Graphique revient au graphique.

## Voir aussi {#voir-aussi}

[2.5 Les graphiques](./produit-graphiques.md) · [2.5.3 Histogramme du temps de flux](./graphique-histogramme-temps-flux.md) · [2.5.4 Nuage de points du temps de flux](./graphique-nuage-points-temps-flux.md) · [2.5.7 Tendance du temps de flux](./graphique-tendance-temps-flux.md) · [2.5.9 Flux d’efficience](./graphique-flux-efficience.md) · [2.5.10 Vieillissement](./graphique-vieillissement.md) · [2.5.14 Flux cumulé](./graphique-flux-cumule.md) · [2.6 La liste des tickets](./produit-liste-tickets.md) · [2.9 Les réglages du produit — Réglages par défaut](./produit-reglages.md#reglages-par-defaut)
