---
id: graphique-evolution-temps-flux
slug: /graphique-evolution-temps-flux
title: "2.5.5 Évolution du temps de flux"
sidebar_label: "2.5.5 Évolution du temps de flux"
sidebar_position: 5.05
guide_version: "8.1"
video: eT4Q-OROU-s
---

## À quoi sert ce graphique {#a-quoi-sert-ce-graphique}

L’Évolution du temps de flux suit, mois par mois, la répartition du temps de flux des tickets terminés : chaque mois est résumé par une boîte, qui situe sa médiane et sa dispersion par rapport au temps de flux médian. Il répond à deux questions : l’équipe va-t-elle plus vite ou plus lentement qu’avant, et ses délais deviennent-ils plus ou moins prévisibles ?

Il se situe entre les deux autres graphiques du temps de flux : l’[Histogramme du temps de flux](./graphique-histogramme-temps-flux.md) montre la répartition sur toute la période, sans l’ordre dans le temps ; le [Nuage de points du temps de flux](./graphique-nuage-points-temps-flux.md) montre chaque ticket à sa date ; l’Évolution résume chaque mois, pour voir la tendance d’un coup d’œil.

## Pour qui {#pour-qui}

- **Product Owner, responsable de livraison** : vérifier que le délai annoncé reste valable mois après mois.
- **Scrum Master, coach agile** : suivre l’effet des actions d’amélioration sur la médiane et sur la dispersion, et en parler en rétrospective.
- **Manager** : comparer les délais avant et après un changement d’organisation ou de pratique.

## Comment y accéder {#comment-y-acceder}

En-tête du produit › Graphiques › Évolution du temps de flux.

## Ce que vous voyez {#ce-que-vous-voyez}

<figure>

![L’Évolution du temps de flux, avec le détail d’un mois](/img/fiches/graphique-evolution-temps-flux/figure-42.png)

<figcaption>Figure 42 – L’Évolution du temps de flux</figcaption>
</figure>

| Élément | Ce qu’il montre |
| --- | --- |
| Les boîtes | Une boîte par mois (axe horizontal), sur le temps de flux en jours (axe vertical) des tickets terminés dans le mois. Le bas et le haut de la boîte sont le premier et le troisième quartile : la moitié des tickets du mois se trouve entre les deux. L’axe vertical prend le nom du temps mesuré, par exemple le temps de cycle. |
| Le trait blanc dans la boîte | La médiane du mois : la moitié des tickets a été terminée en ce temps ou moins. |
| Les moustaches | Le minimum et le maximum du mois. |
| Les lignes 25 %, 50 %, 75 %, 85 % et 98 % | Les centiles du temps de flux sur toute la période, avec leur valeur en jours, pour situer chaque mois par rapport à l’ensemble. |
| Les lignes LCL, UCL, LNPL et UNPL | Les limites de contrôle et les limites naturelles du processus, calculées sur toute la période : voir le [Nuage de points du temps de flux](./graphique-nuage-points-temps-flux.md#ce-que-vous-voyez). |
| La légende | Chaque ligne du graphique, avec sa valeur en jours. |
| La barre de navigation | Au-dessus du graphique, un aperçu de tous les mois. |
| Sélection multiple | Au-dessus du graphique, l’interrupteur qui permet de lister les tickets de plusieurs mois à la fois. |
| Le type de distribution | Sous le graphique, la forme de la distribution du temps de flux, qui indique si sa variabilité est maîtrisée. |
| Le panneau Filtres | À gauche : Période, Première étape, Dernière étape, puis les filtres des tickets. La flèche ‹ replie le panneau. |

## Ce que vous pouvez faire {#ce-que-vous-pouvez-faire}

Les actions communes à tous les graphiques (filtrer, afficher le tableau, demander une analyse à Alice) sont décrites dans [2.5 Les graphiques](./produit-graphiques.md). Période, Première et Dernière étape et les filtres des tickets fonctionnent comme pour l’[Histogramme du temps de flux](./graphique-histogramme-temps-flux.md#ce-que-vous-pouvez-faire) ; ce graphique n’a ni Temps de blocage, ni Grouper par, ni Moyenne. La liste des tickets et la fiche détaillée d’un ticket fonctionnent comme pour le [Suivi du débit](./graphique-suivi-debit.md#ce-que-vous-pouvez-faire). Propres à ce graphique :

- **Choisir le temps mesuré** : avec Première étape et Dernière étape, comparez par exemple le temps de cycle, à partir de la première étape en cours, au temps de traversée, à partir du backlog. Les boîtes, les lignes et le type de distribution sont recalculés.
- **Lire le détail d’un mois** : survolez sa boîte pour voir son maximum, son troisième quartile, sa médiane, son premier quartile et son minimum, en jours.
- **Zoomer sur quelques mois** : faites glisser les poignées de la barre de navigation, ou la souris sur le graphique pour sélectionner des mois ; le bouton − revient à toute la période.
- **Lister les tickets d’un mois** : cliquez sur sa boîte. La liste s’ouvre à droite, sous le nom du mois et son nombre de tickets. Elle donne pour chaque ticket son temps de flux, sa date de fin et son temps de blocage ; Colonnes en ajoute d’autres.
- **Voir le détail d’un ticket** : cliquez sur un ticket de la liste. Sa fiche détaillée donne ses temps, son efficience, son temps de blocage et son parcours étape par étape ; les flèches passent au ticket précédent ou suivant, et le bouton Ouvrir le ticket dans Jira l’ouvre dans Jira.
- **Lister les tickets de plusieurs mois** : activez Sélection multiple, puis Maj + clic sur d’autres boîtes. La liste indique le nombre de colonnes sélectionnées et regroupe les tickets par mois.
- **Comprendre le type de distribution** : cliquez sur le ⓘ à côté. Une fenêtre en explique les impacts et les actions recommandées.
- **Exporter le graphique** : le bouton … l’exporte en image (PNG, JPG, SVG ou PDF) ou en données (JSON, CSV, XLSX, HTML ou PDF), ou l’imprime (Imprimer) ; l’icône voisine l’affiche en plein écran.

<figure>

![Les tickets de deux mois sélectionnés, regroupés par mois](/img/fiches/graphique-evolution-temps-flux/figure-43.png)

<figcaption>Figure 43 – Les tickets de deux mois sélectionnés</figcaption>
</figure>

<figure>

![La fiche détaillée d’un ticket, avec l’infobulle du bouton Ouvrir le ticket dans Jira](/img/fiches/graphique-evolution-temps-flux/figure-44.png)

<figcaption>Figure 44 – La fiche détaillée d’un ticket</figcaption>
</figure>

## Comment le lire {#comment-le-lire}

Lisez le graphique en quatre temps :

1. **La médiane** : suivez le trait blanc des boîtes de gauche à droite. Il donne la tendance du temps de flux habituel : s’il monte, l’équipe va plus lentement ; s’il descend, plus vite.
2. **La hauteur des boîtes** : l’écart entre le premier et le troisième quartile mesure la variabilité du mois. Plus la boîte est basse et courte, plus les délais sont courts et prévisibles.
3. **Les boîtes par rapport aux lignes** : une boîte sous la ligne 50 % correspond à un mois plus rapide que l’ensemble de la période ; une boîte qui monte au-dessus de la ligne 85 % à un mois où beaucoup de tickets ont dépassé le délai habituel.
4. **Les moustaches** : une moustache au-delà de UCL ou de UNPL signale au moins un ticket hors norme ce mois-là. Cliquez sur la boîte pour le trouver dans la liste.

Tenez compte du nombre de tickets de chaque mois, affiché en tête de sa liste : une boîte construite sur quelques tickets dit peu de chose.

## Cas d’usage {#cas-dusage}

| Situation | Ce que montre le graphique | Ce qu’on en conclut |
| --- | --- | --- |
| L’équipe a limité son travail en cours il y a trois mois. | Depuis, les médianes baissent et les boîtes raccourcissent. | L’action porte ses fruits : la poursuivre, et réduire la période à l’après-changement avant de revoir les délais annoncés. |
| Un client trouve que l’équipe livre de plus en plus lentement. | Des médianes stables, mais des moustaches de plus en plus hautes. | Le temps habituel ne bouge pas ; quelques tickets très longs dégradent l’impression d’ensemble : ouvrir ces mois et traiter ces tickets. |
| On veut savoir si les délais viennent du travail ou de l’attente avant de commencer. | Avec le backlog comme première étape, les boîtes et la ligne 85 % montent nettement par rapport au temps de cycle. | L’attente avant démarrage pèse lourd : revoir l’alimentation du backlog et ce que l’équipe s’engage à commencer. |
| Un mois sort nettement du lot. | Une boîte bien plus haute que les autres, avec une moustache au-delà de UCL. | Un événement ponctuel (congés, incident, clôture de tickets anciens) : ouvrir le mois pour en trouver la cause. |

## Signaux à surveiller {#signaux-a-surveiller}

| Signal | Ce qu’il peut indiquer |
| --- | --- |
| Une médiane qui monte plusieurs mois de suite | Un temps de flux qui se dégrade : tickets plus gros, plus d’attente, trop de travail en cours. |
| Des boîtes qui s’allongent | Des délais de moins en moins prévisibles. |
| Une boîte qui dépasse la ligne 85 % | Un mois où beaucoup de tickets ont dépassé le délai habituel. |
| Des moustaches au-delà de UCL ou de UNPL | Quelques tickets très longs : blocage, dépendance externe, ticket oublié ou clôturé après coup. |
| Un mois très différent des autres | Un événement ponctuel : congés, incident, changement d’organisation, clôture de tickets anciens. |
| Des boîtes écrasées vers le bas avec de longues moustaches | Une majorité de tickets rapides et une traîne de tickets longs : un travail de natures différentes, à séparer par les filtres. |

## L’analyse d’Alice {#lanalyse-dalice}

Sur ce graphique, Alice produit un rapport en plusieurs parties :

- **Synthèse** : l’évolution de la médiane et de la dispersion, et les mois qui se détachent.
- **Tendance du P50 (médiane)** : la tendance (par exemple en amélioration ou mitigée), le premier et le dernier P50, sa variation, le meilleur et le pire mois.
- **Tendance de l’IQR (dispersion)** : les mêmes repères pour l’écart entre le premier et le troisième quartile.
- **Détail par période** : un rappel de ce qu’est un SLE (niveau de service attendu), puis une carte par mois avec son IQR, sa position par rapport à l’ensemble et au SLE, son minimum, ses P25, P50 et P75 et son maximum, et un commentaire pour les mois marquants.
- **Risques identifiés**, avec leur probabilité et leur impact, **Recommandations** classées par priorité, avec leur impact attendu, **Questions de rétrospective** et **Limites de l’analyse**.

Le rapport se télécharge en HTML ou en PDF.

<figure>

![L’analyse d’Alice de l’Évolution du temps de flux, avec le détail par période](/img/fiches/graphique-evolution-temps-flux/figure-45.png)

<figcaption>Figure 45 – L’analyse d’Alice de l’Évolution du temps de flux</figcaption>
</figure>

**Exemple.** Le graphique porte sur toute la période, mais Alice limite son analyse aux 3 derniers mois. Elle décrit une amélioration de septembre à novembre, avec une médiane qui passe de 15 à 7 jours et un IQR réduit de 31 à 13 jours, puis une dégradation en décembre : médiane à 18 jours, IQR à 52,5 jours et un maximum de 137 jours au-delà de l’UCL. Elle juge la tendance de la médiane mitigée et celle de la dispersion déstabilisante. Elle y voit trois risques : une perte de maîtrise du processus en fin d’année, un respect du SLE fragilisé et un biais d’analyse, car le mois de décembre est incomplet. Elle recommande de purger et d’analyser les éléments vieillissants en cours, de capitaliser sur les pratiques du meilleur mois et de réévaluer la distribution une fois le mois terminé.

**Comment s’en servir.** Partez de la synthèse, puis confrontez les tendances de la médiane et de la dispersion au tableau [Signaux à surveiller](#signaux-a-surveiller). Ouvrez les mois cités pour voir leurs tickets, et décidez avec l’équipe s’il s’agit d’un événement ponctuel ou d’une tendance. Les questions de rétrospective sont un bon point de départ pour cette discussion.

## Bon à savoir {#bon-a-savoir}

- Chaque boîte résume un mois : pour voir les tickets un par un et leur date, ouvrez le [Nuage de points du temps de flux](./graphique-nuage-points-temps-flux.md) ; pour la forme de la distribution sur toute la période, l’[Histogramme du temps de flux](./graphique-histogramme-temps-flux.md).
- Seuls les tickets terminés sont comptés, dans le mois de leur fin. Un ticket en cours depuis longtemps n’apparaît pas encore : suivez-le avec le [Vieillissement](./graphique-vieillissement.md).
- Ce graphique n’a pas de filtre Temps de blocage : pour mesurer ce que coûtent les blocages, utilisez l’Histogramme ou le Nuage de points du temps de flux.
- Les temps de flux sont comptés en jours ouvrés, selon le calendrier du produit : voir [2.9 Les réglages du produit](./produit-reglages.md).
- Alice analyse au plus les 3 derniers mois : si la période du graphique est plus longue, une note le signale en tête du rapport. Ses chiffres, ses limites de contrôle par exemple, peuvent donc différer de ceux du graphique.
- Les valeurs proposées à l’ouverture du graphique (période, étapes, filtres) viennent des réglages par défaut du produit : voir [2.9 Les réglages du produit — Réglages par défaut](./produit-reglages.md#reglages-par-defaut).
- En mode Tableau, chaque colonne est un mois : son maximum, son troisième quartile, sa médiane, son premier quartile et son minimum. Le bouton Graphique revient au graphique.

## Voir aussi {#voir-aussi}

[2.5 Les graphiques](./produit-graphiques.md) · [2.5.3 Histogramme du temps de flux](./graphique-histogramme-temps-flux.md) · [2.5.4 Nuage de points du temps de flux](./graphique-nuage-points-temps-flux.md) · [2.5.6 Carte XmR du temps de flux](./graphique-carte-xmr-temps-flux.md) · [2.5.7 Tendance du temps de flux](./graphique-tendance-temps-flux.md) · [2.5.17 Poids des tickets vs Temps de Cycle](./graphique-poids-tickets-temps-cycle.md) · [2.6 La liste des tickets](./produit-liste-tickets.md) · [2.9 Les réglages du produit — Réglages par défaut](./produit-reglages.md#reglages-par-defaut)
