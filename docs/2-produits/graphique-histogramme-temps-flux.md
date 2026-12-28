---
id: graphique-histogramme-temps-flux
slug: /graphique-histogramme-temps-flux
title: "2.5.3 Histogramme du temps de flux"
sidebar_label: "2.5.3 Histogramme du temps de flux"
sidebar_position: 5.03
guide_version: "8.1"
video: GBn1wKlZw0A
---

## À quoi sert ce graphique {#a-quoi-sert-ce-graphique}

L’Histogramme du temps de flux montre la répartition des temps de flux des tickets terminés : combien de tickets ont mis 1, 2, 3… jours entre la première et la dernière étape choisies. Il répond à deux questions : combien de temps met habituellement un ticket, et quel délai peut-on annoncer sans trop de risque ?

C’est le graphique à ouvrir pour annoncer un délai avec un niveau de confiance plutôt qu’une moyenne, par exemple « 85 % des tickets sont terminés en 30 jours ou moins », et pour repérer les tickets qui ont mis beaucoup plus de temps que les autres.

## Pour qui {#pour-qui}

- **Product Owner, responsable de livraison** : annoncer un délai à une demande, avec la probabilité de le tenir.
- **Scrum Master, coach agile** : lire la forme de la distribution, repérer les tickets anormalement longs ou bloqués, et en parler en rétrospective.
- **Manager** : comparer les délais avant et après un changement d’organisation ou de pratique.

## Comment y accéder {#comment-y-acceder}

En-tête du produit › Graphiques › Histogramme du temps de flux.

## Ce que vous voyez {#ce-que-vous-voyez}

<figure>

![L’Histogramme du temps de flux, avec le détail d’une barre et de la courbe Cumul en %](/img/fiches/graphique-histogramme-temps-flux/figure-34.png)

<figcaption>Figure 34 – L’Histogramme du temps de flux</figcaption>
</figure>

| Élément | Ce qu’il montre |
| --- | --- |
| Les barres Fréquence | Une barre par temps de flux, en jours (axe horizontal) : sa hauteur est le nombre de tickets terminés avec ce temps (axe vertical). Avec Grouper par, chaque barre est découpée par groupe. |
| La courbe Cumul en % | Pour chaque temps de flux, la part des tickets terminés en ce temps ou moins (axe de droite). |
| Les lignes 25 %, 50 %, 75 %, 85 % et 98 % | Les centiles du temps de flux, avec leur valeur en jours : 85 % des tickets ont été terminés en au plus la valeur de la ligne 85 %. |
| Les lignes LCL et UCL | Les limites de contrôle, basse et haute : la plage dans laquelle le temps de flux varie normalement. |
| Les lignes LNPL et UNPL | Les limites naturelles du processus, basse et haute. Un ticket au-delà mérite qu’on en cherche la cause. |
| La ligne Moyenne | Le temps de flux moyen, si l’option Moyenne est activée. |
| La légende | Chaque élément du graphique, avec sa valeur en jours pour les lignes. |
| La barre de navigation | Au-dessus du graphique, un aperçu de tous les temps de flux. |
| Sélection multiple | Au-dessus du graphique, l’interrupteur qui permet de lister les tickets de plusieurs barres à la fois. |
| Le type de distribution | Sous le graphique, la forme de la distribution du temps de flux, qui indique si sa variabilité est maîtrisée. |
| Le panneau Filtres | À gauche : Période, Première étape, Dernière étape, Temps de blocage, Grouper par, puis les filtres des tickets et Moyenne. La flèche ‹ replie le panneau. |

## Ce que vous pouvez faire {#ce-que-vous-pouvez-faire}

Les actions communes à tous les graphiques (filtrer, afficher le tableau, demander une analyse à Alice) sont décrites dans [2.5 Les graphiques](./produit-graphiques.md). La liste des tickets et la fiche détaillée d’un ticket fonctionnent comme pour le [Suivi du débit](./graphique-suivi-debit.md#ce-que-vous-pouvez-faire). Propres à ce graphique :

- **Choisir la période** : une période prédéfinie, Tout, ou Définir… pour choisir les dates.
- **Choisir le temps mesuré** avec Première étape et Dernière étape : le temps de flux d’un ticket va de son entrée dans la première étape à son entrée dans la dernière. Les deux listes présentent les étapes du flux, regroupées en À faire, En cours et Terminé. Par exemple, de la première étape en cours à la première étape terminée, vous mesurez le temps de cycle.
- **Choisir comment compter les blocages** avec Temps de blocage : Inclus compte le temps de flux total, blocages compris ; Exclu le compte sans les blocages ; Seul ne garde que le temps passé bloqué.
- **Découper les barres** avec Grouper par : type de tickets, priorité, résolution, feature, version, composant, label ou temps de blocage.
- **Filtrer les tickets** : type, priorité, résolution, feature, version, composant, label, sprint et story points, et selon le projet classe de service, puis Appliquer. RÀZ filtres revient aux valeurs par défaut.
- **Afficher la moyenne** : activez Moyenne pour ajouter la ligne du temps de flux moyen.
- **Lire le détail d’une barre** : survolez-la pour voir son nombre de tickets. Survolez la courbe pour lire la part des tickets terminés en ce temps ou moins.
- **Masquer un élément** : cliquez sur son nom dans la légende, par exemple un groupe de Grouper par ; cliquez de nouveau pour le réafficher.
- **Zoomer sur une plage de temps de flux** : faites glisser les poignées de la barre de navigation.
- **Lister les tickets d’une barre** : cliquez dessus. La liste s’ouvre à droite avec les tickets qui ont eu ce temps de flux. Vous pouvez y rechercher un ticket, filtrer par type, trier les colonnes, choisir les colonnes affichées avec Colonnes et détacher la liste dans une fenêtre.
- **Voir le détail d’un ticket** : cliquez sur un ticket de la liste. Sa fiche détaillée donne ses temps de traversée, de réaction et de cycle, son efficience et son parcours étape par étape ; les flèches passent au ticket précédent ou suivant, et le bouton Ouvrir le ticket dans Jira l’ouvre dans Jira.
- **Lister les tickets de plusieurs barres** : activez Sélection multiple, puis Maj + clic sur d’autres barres. La liste indique le nombre de colonnes sélectionnées et regroupe les tickets par temps de flux.
- **Comprendre le type de distribution** : cliquez sur le ⓘ à côté. Une fenêtre en explique les impacts et les actions recommandées.
- **Exporter le graphique** : le bouton … l’exporte en image (Image) ou en données (Data), ou l’imprime (Imprimer) ; l’icône voisine l’affiche en plein écran.

<figure>

![Les tickets de quatre barres sélectionnées, dans une liste détachée](/img/fiches/graphique-histogramme-temps-flux/figure-35.png)

<figcaption>Figure 35 – Les tickets de quatre barres sélectionnées</figcaption>
</figure>

<figure>

![La fiche détaillée d’un ticket, avec l’infobulle du bouton Ouvrir le ticket dans Jira](/img/fiches/graphique-histogramme-temps-flux/figure-36.png)

<figcaption>Figure 36 – La fiche détaillée d’un ticket</figcaption>
</figure>

## Comment le lire {#comment-le-lire}

Lisez l’histogramme en quatre temps :

1. **Le sommet** : la barre la plus haute donne le temps de flux le plus fréquent, la ligne 50 % le temps médian : la moitié des tickets a été terminée en ce temps ou moins.
2. **L’étalement** : plus les barres sont regroupées à gauche, plus les délais sont courts et prévisibles. Un grand écart entre les lignes 50 % et 85 % signale des délais difficiles à annoncer.
3. **La traîne à droite** : un temps de flux ne descend jamais sous zéro, mais peut s’allonger beaucoup. Les barres isolées loin à droite, au-delà de UNPL ou de UCL, sont des tickets qui ont attendu, été bloqués ou été oubliés. Ouvrez-les.
4. **Le côté gauche** : des tickets à 0 jour peuvent être de vrais petits tickets, ou des tickets passés d’un coup de la première à la dernière étape, sans vraie phase de travail.

Pour annoncer un délai, partez d’une ligne haute plutôt que du sommet : la ligne 85 % donne un délai tenu par environ 85 % des tickets. La moyenne, tirée vers le haut par la traîne, est un mauvais engagement.

## Cas d’usage {#cas-dusage}

| Situation | Ce que montre le graphique | Ce qu’on en conclut |
| --- | --- | --- |
| Un client demande sous quel délai sa demande sera traitée une fois commencée. | Un sommet à 4 jours, une ligne 50 % à 9 jours et une ligne 85 % à 30 jours. | Annoncer 30 jours avec 85 % de confiance, plutôt que la moyenne ou le sommet. |
| Les délais annoncés ne sont jamais tenus. | Un sommet resserré à gauche, mais une longue traîne au-delà de UCL. | Le délai habituel est bon, ce sont quelques tickets qui dérapent : ouvrir les barres de la traîne et chercher ce qui les a retenus. |
| L’équipe se demande quelle part de ses délais vient des blocages. | Avec Temps de blocage sur Exclu, la ligne 85 % recule nettement par rapport à Inclus. | Les blocages pèsent lourd : les traiter raccourcira plus les délais que d’accélérer le travail lui-même. |
| Plusieurs tickets semblent terminés en 0 jour. | Une barre haute à 0 jour, à côté d’une distribution normale. | Ces tickets ne traversent pas vraiment le flux : vérifier la façon dont l’équipe fait avancer ses tickets avant de se fier aux centiles bas. |

## Signaux à surveiller {#signaux-a-surveiller}

| Signal | Ce qu’il peut indiquer |
| --- | --- |
| Une longue traîne à droite | Des tickets bloqués, des dépendances externes, du travail commencé puis délaissé, ou trop de travail en cours. |
| Un grand écart entre les lignes 50 % et 85 % | Des tickets de tailles très différentes, ou une attente imprévisible entre les étapes. |
| Une moyenne nettement au-dessus de la ligne 50 % | Une distribution asymétrique, tirée par quelques tickets très longs. |
| Deux sommets séparés | Deux sortes de travail mêlées : deux types de tickets, deux équipes, ou un chemin rapide et un chemin lent dans le flux. Grouper par aide à les séparer. |
| Des tickets isolés au-delà de UNPL ou de UCL | Un événement exceptionnel : blocage long, ticket oublié, régularisation de tickets anciens. |
| Une barre haute à 0 jour | Des tickets mis à jour après coup ou fermés sans traverser le flux. |
| Une distribution qui se décale vers la droite d’une période à l’autre | Des tickets plus gros, plus d’attente, ou une capacité en baisse. |

## L’analyse d’Alice {#lanalyse-dalice}

Sur ce graphique, Alice produit un rapport en plusieurs parties :

- **Synthèse** : la forme de la distribution, les repères principaux et le délai qu’on peut annoncer.
- **Anomalie de mesure**, le cas échéant : par exemple des tickets à 0 jour, avec leur part du total, leurs causes possibles et leur impact sur la moyenne.
- **Forme de la distribution** : son type, le nombre de tickets, l’écart entre moyenne et médiane, les groupes de valeurs (clusters) et les ruptures (gaps) entre eux.
- **Zones** : la répartition des tickets entre zone rapide (jusqu’à P25), normale (de P25 à P75) et lente (au-delà de P75), et la zone dominante.
- **Définition du SLE** : le SLE recommandé, c’est-à-dire le délai dans lequel l’équipe termine habituellement un ticket avec une probabilité donnée, le tableau des centiles et ce qu’ils couvrent.
- **Temps de flux par groupe**, si le graphique est groupé (par exemple par priorité) : les écarts entre groupes, les groupes le plus lent et le plus rapide au P85, et pour chaque groupe ses tickets, son P50, son P85 et sa part en zone lente.
- **Risques identifiés**, avec leur probabilité et leur impact, **Recommandations** classées par priorité, **Questions de rétrospective** et **Limites de l’analyse**.

Le rapport se télécharge en HTML ou en PDF.

<figure>

![L’analyse d’Alice de l’Histogramme du temps de flux](/img/fiches/graphique-histogramme-temps-flux/figure-37.png)

<figcaption>Figure 37 – L’analyse d’Alice de l’Histogramme du temps de flux</figcaption>
</figure>

**Exemple.** Le graphique de la figure 34 porte sur toute la période, mais Alice limite son analyse aux 3 derniers mois, soit 84 tickets. Elle décrit une distribution asymétrique à droite : une moyenne de 20 jours nettement au-dessus de la médiane de 13 jours, et une longue traîne jusqu’à 108 jours, au-delà de l’UCL. Elle signale 4 tickets à 0 jour comme une anomalie de mesure, et recommande un SLE de 38 jours, au P85. Elle y voit trois risques : des tickets atypiques hors contrôle statistique, un délai médian sous-évalué par les tickets à 0 jour, et une forte dispersion du flux. Elle recommande notamment de suivre l’âge du travail en cours, d’adopter ce SLE comme repère, de clarifier les passages à 0 jour et d’analyser les causes des tickets les plus longs.

**Comment s’en servir.** Partez de la synthèse et du SLE recommandé, puis confrontez la forme de la distribution et les zones au tableau [Signaux à surveiller](#signaux-a-surveiller). Ouvrez les barres de la traîne pour voir leurs tickets, et décidez avec l’équipe s’il s’agit de cas isolés ou d’un fonctionnement durable. Les questions de rétrospective sont un bon point de départ pour cette discussion.

## Bon à savoir {#bon-a-savoir}

- L’histogramme perd l’ordre dans le temps : il dit combien de tickets ont eu un temps de flux, pas quand ils ont été terminés. Pour voir une tendance ou dater un ticket long, ouvrez le [Nuage de points du temps de flux](./graphique-nuage-points-temps-flux.md) ou l’[Évolution du temps de flux](./graphique-evolution-temps-flux.md).
- Seuls les tickets terminés sont comptés. Un ticket en cours depuis longtemps n’apparaît pas encore : suivez-le avec le [Vieillissement](./graphique-vieillissement.md).
- Les temps de flux sont comptés en jours ouvrés, selon le calendrier du produit : voir [2.9 Les réglages du produit](./produit-reglages.md).
- Une période longue donne une distribution plus stable, mais mêle l’ancien et le nouveau fonctionnement de l’équipe. Après un changement, préférez une période récente.
- Alice analyse au plus les 3 derniers mois : si la période du graphique est plus longue, une note le signale en tête du rapport. Ses chiffres peuvent donc différer des lignes du graphique.
- Les valeurs proposées à l’ouverture du graphique (période, étapes, filtres) viennent des réglages par défaut du produit : voir [2.9 Les réglages du produit — Réglages par défaut](./produit-reglages.md#reglages-par-defaut).
- En mode Tableau, chaque colonne est un temps de flux, avec sa fréquence et son cumul en % ; si le graphique est groupé, une ligne par groupe donne ses tickets, et un second tableau donne pour chaque groupe son nombre de tickets, sa moyenne, son P50 et son P85.

## Voir aussi {#voir-aussi}

[2.5 Les graphiques](./produit-graphiques.md) · [2.5.2 Histogramme de débit](./graphique-histogramme-debit.md) · [2.5.4 Nuage de points du temps de flux](./graphique-nuage-points-temps-flux.md) · [2.5.17 Poids des tickets vs Temps de Cycle](./graphique-poids-tickets-temps-cycle.md) · [2.4 Les tableaux de bord](./produit-tableaux-de-bord.md) — carte Temps du flux · [2.6 La liste des tickets](./produit-liste-tickets.md) · [2.9 Les réglages du produit — Réglages par défaut](./produit-reglages.md#reglages-par-defaut)
