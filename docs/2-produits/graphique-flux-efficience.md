---
id: graphique-flux-efficience
slug: /graphique-flux-efficience
title: "2.5.9 Flux d’efficience"
sidebar_label: "2.5.9 Flux d’efficience"
sidebar_position: 5.09
guide_version: "8.1"
video: C4X8mygc4Xk
---

## À quoi sert ce graphique {#a-quoi-sert-ce-graphique}

Le Flux d’efficience montre comment se répartissent les tickets terminés sur la période selon leur efficience, c’est-à-dire la part de leur temps passée dans des étapes de travail actif plutôt qu’en attente. Une efficience de 40 % signifie qu’un ticket a été en travail 40 % du temps et a attendu le reste. Il répond à une question simple : nos délais viennent-ils du travail ou de l’attente ?

Il complète les autres graphiques du flux : l’[Histogramme du temps de flux](./graphique-histogramme-temps-flux.md) et le [Nuage de points du temps de flux](./graphique-nuage-points-temps-flux.md) montrent combien de temps prennent les tickets, sans dire de quoi ce temps est fait. Le Flux d’efficience en donne la part active. Le [Flux par étape](./graphique-flux-par-etape.md) montre ensuite dans quelles étapes se trouve l’attente. Le [Vieillissement](./graphique-vieillissement.md), lui, porte sur les tickets encore en cours.

## Pour qui {#pour-qui}

- **Scrum Master, coach agile** : montrer à l’équipe la place de l’attente dans ses délais, et en parler en rétrospective.
- **Product Owner, responsable de livraison** : savoir si réduire les délais passe par moins d’attente ou par des tickets plus petits.
- **Manager** : agir sur les passages de relais, les validations et les dépendances, puis vérifier l’effet de ces actions.

## Comment y accéder {#comment-y-acceder}

En-tête du produit › Graphiques › Flux d’efficience.

## Ce que vous voyez {#ce-que-vous-voyez}

<figure>

![Le Flux d’efficience, avec le détail de la colonne 0 % et les lignes 50 % et 75 % des tickets](/img/fiches/graphique-flux-efficience/figure-61.png)

<figcaption>Figure 61 – Le Flux d’efficience</figcaption>
</figure>

| Élément | Ce qu’il montre |
| --- | --- |
| Les colonnes | Une colonne par valeur d’efficience, de 0 à 100 % (axe horizontal) : sa hauteur est le nombre de tickets terminés qui ont cette efficience (axe vertical). |
| Les couleurs | La part de chaque groupe dans la colonne, selon le réglage Grouper par : au départ, les types de tickets. |
| Les lignes 50 % et 75 % des tickets | Des repères en pointillés : la moitié, puis les trois quarts des tickets ont au plus l’efficience de la ligne. Elles s’affichent sur la vue complète. |
| La légende | Le groupe qui correspond à chaque couleur. |
| La barre de navigation | Au-dessus du graphique, un aperçu de toutes les valeurs d’efficience. |
| Sélection multiple | Au-dessus du graphique, l’interrupteur qui permet de lister les tickets de plusieurs colonnes à la fois. |
| Le panneau Filtres | À gauche : Période, Grouper par, puis les filtres des tickets. La flèche ‹ replie le panneau. |

## Ce que vous pouvez faire {#ce-que-vous-pouvez-faire}

Les actions communes à tous les graphiques (filtrer, afficher le tableau, demander une analyse à Alice) sont décrites dans [2.5 Les graphiques](./produit-graphiques.md). La période et les filtres des tickets fonctionnent comme pour l’[Histogramme du temps de flux](./graphique-histogramme-temps-flux.md#ce-que-vous-pouvez-faire). La liste des tickets et la fiche détaillée d’un ticket fonctionnent comme pour le [Suivi du débit](./graphique-suivi-debit.md#ce-que-vous-pouvez-faire). Propres à ce graphique :

- **Lire le détail d’une colonne** : survolez-la pour voir combien de tickets de chaque groupe ont cette efficience.
- **Grouper les tickets** : dans Grouper par, choisissez Type de tickets, Priorité, Résolution, Feature, Version, Composant ou Label, puis Appliquer. Vous voyez ainsi si un groupe attend plus que les autres.
- **Zoomer sur quelques valeurs** : quand beaucoup de tickets sont à 0 % ou à 100 %, les autres colonnes deviennent minuscules. Faites glisser les poignées de la barre de navigation, ou la souris sur le graphique, pour les agrandir : l’axe vertical s’adapte. Le bouton − revient à toutes les valeurs.
- **Lister les tickets d’une colonne** : cliquez dessus. La liste s’ouvre à droite, sous la valeur d’efficience et son nombre de tickets. Elle donne pour chaque ticket son efficience, son temps de cycle et son temps de blocage ; Colonnes en ajoute d’autres, et un bouton la détache dans une fenêtre que vous pouvez déplacer.
- **Voir le détail d’un ticket** : cliquez sur un ticket de la liste. Sa fiche détaillée donne ses temps, son efficience, son temps de blocage et son parcours étape par étape, qui montre où il a attendu ; les flèches passent au ticket précédent ou suivant, et le bouton Ouvrir le ticket dans Jira l’ouvre dans Jira.
- **Lister les tickets de plusieurs colonnes** : activez Sélection multiple, puis Maj + clic sur d’autres colonnes. La liste indique le nombre de colonnes sélectionnées et regroupe les tickets par efficience.
- **Exporter le graphique** : le bouton … l’exporte en image (PNG, JPG, SVG ou PDF) ou en données (JSON, CSV, XLSX, HTML ou PDF), ou l’imprime (Imprimer) ; l’icône voisine l’affiche en plein écran.

<figure>

![Le Flux d’efficience après un zoom sur les valeurs intermédiaires, avec le détail de la colonne 29 %](/img/fiches/graphique-flux-efficience/figure-62.png)

<figcaption>Figure 62 – Zoom sur les valeurs intermédiaires</figcaption>
</figure>

<figure>

![Les tickets de quatre colonnes sélectionnées, regroupés par efficience](/img/fiches/graphique-flux-efficience/figure-63.png)

<figcaption>Figure 63 – Les tickets de plusieurs colonnes sélectionnées</figcaption>
</figure>

<figure>

![La fiche détaillée d’un ticket, avec son efficience, son parcours et l’infobulle du bouton Ouvrir le ticket dans Jira](/img/fiches/graphique-flux-efficience/figure-64.png)

<figcaption>Figure 64 – La fiche détaillée d’un ticket</figcaption>
</figure>

## Comment le lire {#comment-le-lire}

Lisez le graphique en quatre temps :

1. **Les deux bords** : regardez d’abord les colonnes 0 % et 100 %. Un ticket à 0 % n’est passé par aucune étape active ; un ticket à 100 % n’a connu aucune attente. Deux grands pics à ces endroits interrogent la mesure (étapes sautées, étapes mal classées) avant d’interroger l’équipe.
2. **Le niveau** : la ligne 50 % donne l’efficience médiane. Plus elle est à gauche, plus les tickets passent leur temps à attendre : le premier levier est alors l’attente, pas la vitesse de travail.
3. **La dispersion** : zoomez entre les deux bords. Des colonnes regroupées montrent des tickets au parcours comparable ; des colonnes étalées montrent que certains attendent beaucoup et d’autres presque pas.
4. **Les tickets** : ouvrez les colonnes de gauche et cherchez, dans le parcours de chaque ticket, l’étape où il a attendu.

Lisez toujours l’efficience avec le temps de flux : un ticket court peut avoir une efficience basse sans que ce soit un problème, un ticket très long peut avoir une efficience haute. Tenez compte aussi du nombre de tickets : sur quelques tickets, l’efficience dit peu de chose.

## Cas d’usage {#cas-dusage}

| Situation | Ce que montre le graphique | Ce qu’on en conclut |
| --- | --- | --- |
| Les délais sont longs et l’équipe pense manquer de bras. | Les colonnes les plus hautes et la ligne 50 % sont à gauche. | Les tickets attendent plus qu’ils ne sont travaillés : réduire l’attente avant d’ajouter de la capacité. |
| Les délais sont longs, mais l’équipe ne voit pas d’attente. | Presque tous les tickets sont proches de 100 %. | L’attente est cachée dans des étapes actives, ou les tickets sont trop gros : ouvrir le Flux par étape et revoir le réglage des étapes. |
| Deux grands pics, à 0 % et à 100 %, écrasent le graphique. | Il n’y a presque rien entre les deux. | La mesure est à vérifier : tickets passés directement à Terminé, statuts mis à jour après coup, étapes mal classées. |
| On veut savoir quels tickets attendent le plus. | Avec Grouper par sur Priorité ou Type de tickets, un groupe domine les colonnes de gauche. | Ces tickets sont mis de côté ou dépendent d’une validation : revoir la façon dont ils sont pris en charge. |
| L’équipe a limité son travail en cours. | D’une période à l’autre, la ligne 50 % se déplace vers la droite. | Les tickets attendent moins : l’action porte ses fruits ; le confirmer sur le temps de flux. |

## Signaux à surveiller {#signaux-a-surveiller}

| Signal | Ce qu’il peut indiquer |
| --- | --- |
| La ligne 50 % très à gauche | Trop de travail en cours, des files d’attente entre les étapes. |
| Un pic à 100 % | Des étapes d’attente absentes du flux ou déclarées actives : une mesure trop flatteuse. |
| Un pic à 0 % | Des tickets qui ne sont passés par aucune étape active : étapes sautées, tickets annulés ou fermés sans travail. |
| Des colonnes étalées de 0 à 100 % | Un parcours irrégulier : urgences qui passent devant, tickets mis de côté. |
| Une ligne 50 % qui recule d’une période à l’autre | De l’attente qui s’installe : validations plus lentes, dépendances, priorités qui changent. |

## L’analyse d’Alice {#lanalyse-dalice}

Sur ce graphique, Alice analyse la répartition des tickets selon leur efficience. Son rapport reprend en tête la période, le nombre total de tickets, les types de tickets et les filtres. Si la période choisie est plus longue, une note précise que l’analyse porte au plus sur les 3 derniers mois. Le rapport comprend :

- **Résumé** : la forme de la répartition, l’efficience médiane et un commentaire d’ensemble.
- **Niveau d’efficience global** : un verdict, la position de la médiane (P50) parmi cinq zones, de critique à excellent, et les centiles P50, P75, P85 et P95, avec leur interprétation.
- **Distribution de l’efficience** : le nombre de tickets par valeur d’efficience et les regroupements notables.
- **Part par zone d’efficience** : le nombre et la part des tickets dans chacune des cinq zones. Le tableau donne les seuils de chaque zone, qui peuvent changer d’une analyse à l’autre.
- **Comparaison par type de ticket** : pour chaque type, sa médiane estimée et ses tickets en zone critique et en zone excellente.
- **Valeurs extrêmes** : les tickets à 0 % (toujours en attente) et à 100 % (jamais en attente).
- **Principal levier d’amélioration**, **Risques identifiés**, avec leur probabilité et leur impact, **Recommandations** classées par priorité, avec leur impact attendu, **Questions de rétrospective** et **Limites de l’analyse**.

Le rapport se télécharge en HTML ou en PDF.

<figure>

![L’analyse d’Alice du Flux d’efficience, avec le résumé et le niveau d’efficience global](/img/fiches/graphique-flux-efficience/figure-65.png)

<figcaption>Figure 65 – L’analyse d’Alice du Flux d’efficience</figcaption>
</figure>

**Exemple.** Sur 1 681 tickets, Alice relève une répartition coupée en deux : 774 tickets à 0 % et 753 à 100 %. Elle avertit que la médiane de 49 % ne décrit donc aucun flux réel : il n’y a presque rien entre les deux. Elle y voit un problème de mesure plutôt que de performance : étapes actives et d’attente mal classées, ou tickets fermés sans passer par une étape de travail. Tous les types de tickets sont touchés de la même façon. Elle signale trois risques : des données de flux peu fiables, du travail invisible et des tickets abandonnés en attente. Elle recommande de vérifier le classement des étapes, d’examiner un échantillon de tickets à 0 % et à 100 %, et de mieux gérer les tickets annulés ou en double.

**Comment s’en servir.** Partez du verdict et des valeurs extrêmes, puis confrontez-les au tableau [Signaux à surveiller](#signaux-a-surveiller). Si Alice met en doute la mesure, corrigez d’abord le classement des étapes. Sinon, ouvrez les colonnes de la zone critique pour voir où les tickets ont attendu. Les questions de rétrospective sont un bon point de départ pour en parler avec l’équipe.

## Bon à savoir {#bon-a-savoir}

- L’efficience d’un ticket est son temps dans les étapes actives, divisé par son temps total dans les étapes À faire et En cours. L’attente avant le début du travail compte donc aussi.
- L’efficience dépend du réglage des étapes : pour chaque étape en cours, un interrupteur indique si elle est du travail actif ou de l’attente. Voir [2.9 Les réglages du produit](./produit-reglages.md).
- Une attente qui se passe dans une étape active (un ticket en revue que personne ne regarde) compte comme du travail. L’efficience réelle est alors plus basse que celle affichée.
- Une efficience basse n’est pas une faute de l’équipe : elle montre que le travail attend entre deux étapes. Viser 100 % n’a pas de sens ; suivez plutôt sa progression.
- Seuls les tickets terminés sur la période sont comptés. Un ticket en cours depuis longtemps n’apparaît pas encore : suivez-le avec le [Vieillissement](./graphique-vieillissement.md).
- Ce graphique n’a ni choix des étapes ni filtre Temps de blocage : l’efficience porte toujours sur le parcours entier du ticket.
- Les temps sont comptés en jours ouvrés, selon le calendrier du produit : voir [2.9 Les réglages du produit](./produit-reglages.md).
- Les valeurs proposées à l’ouverture du graphique (période, filtres) viennent des réglages par défaut du produit : voir [2.9 Les réglages du produit — Réglages par défaut](./produit-reglages.md#reglages-par-defaut).
- En mode Tableau, chaque colonne est une valeur d’efficience et chaque ligne un groupe : le tableau donne le nombre de tickets. Le bouton Graphique revient au graphique.

## Voir aussi {#voir-aussi}

[2.5 Les graphiques](./produit-graphiques.md) · [2.5.3 Histogramme du temps de flux](./graphique-histogramme-temps-flux.md) · [2.5.4 Nuage de points du temps de flux](./graphique-nuage-points-temps-flux.md) · [2.5.8 Flux par étape](./graphique-flux-par-etape.md) · [2.5.10 Vieillissement](./graphique-vieillissement.md) · [2.4 Les tableaux de bord](./produit-tableaux-de-bord.md) — carte Efficience · [2.6 La liste des tickets](./produit-liste-tickets.md) · [2.9 Les réglages du produit — Réglages par défaut](./produit-reglages.md#reglages-par-defaut)
