---
id: graphique-poids-tickets-temps-cycle
slug: /graphique-poids-tickets-temps-cycle
title: "2.5.17 Poids des tickets vs Temps de Cycle"
sidebar_label: "2.5.17 Poids des tickets vs Temps de Cycle"
sidebar_position: 5.17
guide_version: "8.1"
video: VEvIKjGzi0k
---

## À quoi sert ce graphique {#a-quoi-sert-ce-graphique}

Le graphique Poids des tickets vs Temps de Cycle met face à face l’estimation d’un ticket, en story points, et le temps qu’il a vraiment pris. Il répond à une question : les estimations en story points aident-elles à prévoir le temps de cycle ?

Chaque ticket est un point : son estimation le place dans une colonne, son temps de cycle fixe sa hauteur. Si les estimations prévoient bien la durée, les colonnes montent régulièrement et se chevauchent peu. Si les points d’une même colonne s’étalent de quelques heures à plusieurs semaines, l’estimation ne dit pas quand le ticket sera fini. Au-dessus du graphique, FAP résume sa réponse en une phrase.

Quand la réponse est non, appuyez-vous sur le temps de flux observé : le délai dans lequel 85 % des tickets se terminent, quelle que soit leur estimation. L’[Histogramme du temps de flux](./graphique-histogramme-temps-flux.md) le donne pour les étapes de votre choix. L’estimation garde son utilité pour discuter du contenu d’un ticket, pas pour annoncer une date.

## Pour qui {#pour-qui}

- **Product Owner, responsable de livraison** : savoir si l’on peut déduire une date d’une estimation.
- **Équipe, Scrum Master, coach agile** : parler des estimations avec des faits, et ouvrir les tickets dont la durée surprend.
- **Manager** : comprendre pourquoi un petit ticket peut durer longtemps, sans juger l’équipe sur ses estimations.

## Comment y accéder {#comment-y-acceder}

En-tête du produit › Graphiques › Poids des tickets vs Temps de Cycle.

## Ce que vous voyez {#ce-que-vous-voyez}

<figure>

![Le graphique Poids des tickets vs Temps de Cycle sur toute la période : 186 tickets, répartis en huit valeurs de story points](/img/fiches/graphique-poids-tickets-temps-cycle/figure-100.png)

<figcaption>Figure 100 – Le graphique Poids des tickets vs Temps de Cycle</figcaption>
</figure>

| Élément | Ce qu’il montre |
| --- | --- |
| Le bandeau | La réponse de FAP en une phrase, puis ses chiffres : la corrélation (ρ de Spearman) et le nombre de tickets, le délai de 85 % des tickets pour deux valeurs, la part des tickets qui durent plus d’un sprint et le SLE de l’équipe. |
| Les colonnes | Une colonne par valeur de story points (axe horizontal, Story Points), avec son nombre de tickets : « n=24 ». La mention « faible volume » signale une colonne trop peu remplie. |
| Les points | Un point par ticket, à la hauteur de son temps de cycle (axe vertical, Temps de cycle, en jours). La couleur donne le type : Task, Story ou Bug. L’orange signale un ticket bloqué au moins une demi-journée dans le flux. |
| Les traits de chaque colonne | Trait foncé : la médiane (P50), la moitié des tickets ont pris moins de temps. Trait orange : le 85e percentile (P85), avec sa valeur arrondie au jour supérieur. Les colonnes à faible volume n’ont pas de trait. |
| La ligne SLE · P85 global | Le délai dans lequel 85 % de tous les tickets se terminent, sans tenir compte de l’estimation. |
| La ligne 1 sprint | La durée d’un sprint, en jours ouvrés. Un point au-dessus a duré plus d’un sprint. |
| Les repères ▲ | Au-dessus d’une colonne, « ▲ 2 > 50 j » signale deux tickets trop longs pour tenir dans l’échelle. |
| Échelle | Jusqu’au P95 laisse de côté les tickets les plus longs, Tout les montre, Logarithmique étire le bas du graphique. |
| Sélection multiple | L’interrupteur qui permet de lister les tickets de plusieurs valeurs à la fois. |
| Le panneau Filtres | À gauche : Période, Temps de blocage et Distinguer les tickets bloqués, puis les filtres des tickets. La flèche ‹ replie le panneau. |

Le bouton Tableau affiche les chiffres exacts. Pour chaque valeur de story points, un premier tableau donne le temps de cycle moyen, minimum, maximal, médian et P85, la part du temps bloquée et le nombre de tickets. Un second répartit les tickets selon le nombre de sprints qu’ils ont duré.

<figure>

![Le mode Tableau : les temps de cycle de chaque valeur de story points, puis la répartition des tickets par nombre de sprints](/img/fiches/graphique-poids-tickets-temps-cycle/figure-101.png)

<figcaption>Figure 101 – Les mêmes données en mode Tableau</figcaption>
</figure>

## Ce que vous pouvez faire {#ce-que-vous-pouvez-faire}

Les actions communes à tous les graphiques (filtrer, afficher le tableau, demander une analyse à Alice) sont décrites dans [2.5 Les graphiques](./produit-graphiques.md). La liste des tickets et la fiche détaillée d’un ticket fonctionnent comme pour le [Suivi du débit](./graphique-suivi-debit.md#ce-que-vous-pouvez-faire). Propres à ce graphique :

- **Choisir la période** : une période prédéfinie, de La semaine dernière à 6 derniers mois, Tout, ou Définir… pour choisir les dates.
- **Changer d’échelle** : passez sur Tout pour voir les tickets les plus longs, ou sur Logarithmique pour séparer les tickets courts.
- **Mesurer l’effet des blocages** avec Temps de blocage : Exclu retire du temps de cycle le temps passé bloqué dans le flux. Un bandeau bleu compare alors la corrélation avec et sans blocage, et dit si le blocage explique l’écart. C’est une projection : elle ne change ni le SLE, ni la prévision, ni les cartes du tableau de bord.
- **Regarder le temps bloqué à part** : Seul ne garde que les tickets bloqués au moins une fois pendant leur temps de cycle, et place chacun à la hauteur de son temps bloqué. Les drapeaux posés dans le backlog ne comptent pas.
- **Repérer les tickets bloqués** avec Distinguer les tickets bloqués : désactivez-le pour rendre à chaque point la couleur de son type.
- **Lire un point** : survolez-le. Une bulle donne la clé du ticket, son type, ses story points et son temps de cycle.
- **Lister les tickets d’une valeur** : cliquez sur un point. La liste s’ouvre à droite avec tous les tickets de la même valeur, du plus long au plus court : temps de cycle, date de fin, temps bloqué dans le flux et temps hors blocage. Colonnes en ajoute d’autres, comme la priorité, l’efficience ou le temps de traversée. Les étiquettes Bug, Story et Task, avec leur nombre, filtrent la liste d’un clic. Survolez une ligne pour retrouver son point sur le graphique.
- **Détacher la liste** : affichez-la dans une fenêtre flottante, à déplacer, agrandir ou réduire.
- **Comparer plusieurs valeurs** : activez Sélection multiple, ou utilisez Maj + clic. La liste regroupe les tickets par valeur de story points.
- **Voir le détail d’un ticket** : cliquez sur un ticket de la liste. Sa fiche montre dans quelle étape le temps est passé ; les flèches passent au ticket précédent ou suivant, et le bouton Ouvrir le ticket dans Jira l’ouvre dans Jira.
- **Exporter le graphique** : le bouton … l’exporte en image ou en données, ou l’imprime (Imprimer) ; l’icône voisine l’affiche en plein écran.

Les réglages du panneau Filtres s’appliquent avec le bouton Appliquer ; RÀZ filtres revient aux valeurs par défaut.

<figure>

![La liste des vingt tickets estimés à 8 story points, dans une fenêtre flottante au-dessus du graphique](/img/fiches/graphique-poids-tickets-temps-cycle/figure-102.png)

<figcaption>Figure 102 – Les tickets d’une valeur, dans une fenêtre flottante</figcaption>
</figure>

<figure>

![Les 64 tickets estimés à 3 et à 8 story points, sélectionnés ensemble et regroupés par valeur](/img/fiches/graphique-poids-tickets-temps-cycle/figure-103.png)

<figcaption>Figure 103 – Les tickets de deux valeurs sélectionnées</figcaption>
</figure>

<figure>

![La fiche détaillée d’un ticket de 3 story points : 49 jours de temps de cycle, dont 37 dans la même étape](/img/fiches/graphique-poids-tickets-temps-cycle/figure-104.png)

<figcaption>Figure 104 – La fiche détaillée d’un ticket</figcaption>
</figure>

## Comment le lire {#comment-le-lire}

Lisez le graphique en quatre temps :

1. **Les volumes** : regardez d’abord le « n » de chaque colonne. Une valeur avec deux ou trois tickets ne prouve rien, dans un sens comme dans l’autre.
2. **Les médianes** : suivez les traits foncés de gauche à droite. S’ils montent à chaque valeur, les tickets plus gros prennent en général plus de temps. S’ils montent puis redescendent, l’ordre des estimations n’est pas celui des durées.
3. **Le chevauchement** : comparez les hauteurs couvertes par deux colonnes voisines. Plus elles se recouvrent, moins l’estimation d’un ticket renseigne sur sa durée, même si les médianes montent.
4. **Le délai à 85 %** : comparez les traits orange entre eux, puis à la ligne SLE. S’ils ne suivent pas l’ordre des estimations, une seule règle pour tous les tickets, le SLE, est plus sûre qu’une règle par valeur.

Prenons les figures 100 et 101. Elles comptent 186 tickets, et FAP conclut : « Les Story Points prédisent mal le temps de cycle. »

Les médianes montent dans l’ensemble, de 4,7 jours pour 1 point à 24,6 jours pour 8 points. Mais l’ordre n’est pas respecté : 14,6 jours pour 3 points contre 11,2 pour 5 points, et 19,6 jours seulement pour 13 points. C’est ce que résume la corrélation de 0,44, dite modérée : 0 voudrait dire aucun lien, et 1 un ordre parfaitement respecté.

Les répartitions se recouvrent presque entièrement. Un ticket de 3 points a duré de 0,3 à 71,2 jours, un ticket de 5 points de 0,7 à 102,3 jours. Le P85 des 3 points, 39,5 jours, dépasse même celui des 13 points, 34,3 jours. Savoir qu’un ticket « vaut 3 » ou « vaut 13 » ne permet donc pas d’annoncer une date différente.

Une valeur fait exception : 1 point. Sur 24 tickets, 22 ont tenu dans un sprint, et 85 % se terminent en 9 jours au plus. Dans cette équipe, « très petit » est une information utile ; les nuances au-dessus le sont beaucoup moins. Quant aux valeurs 20 et 21, avec deux tickets chacune, elles ne permettent aucune conclusion.

Le blocage n’explique pas l’écart. Avec Temps de blocage sur Exclu, la corrélation reste à 0,44 : le blocage ne représente que 8 % du temps de cycle de la période. Sur Seul, 18 tickets sur 186 ont été bloqués au moins une fois, et leur temps bloqué dépend peu de leurs story points.

**Que faire quand la réponse est non ?**

- **Annoncer un délai observé** : ici, 85 % des tickets se terminent en 33 jours ouvrés ou moins, quelle que soit leur estimation. Suivez ce délai avec l’[Histogramme du temps de flux](./graphique-histogramme-temps-flux.md) et l’[Évolution du temps de flux](./graphique-evolution-temps-flux.md).
- **Prévoir en nombre de tickets** : pour un lot ou une date, utilisez [la prévision](./produit-prevision.md), qui part du rythme réel de l’équipe.
- **Découper** : si seuls les plus petits tickets sont prévisibles, découpez les autres plutôt que d’affiner leur estimation.
- **Chercher où passe le temps** : ouvrez les tickets longs de chaque colonne. Une étape d’attente pèse souvent plus que la taille du travail.

Restez prudent dans l’autre sens aussi. Si les durées montent avec les points, cela ne prouve pas que l’estimation cause la durée : les gros tickets peuvent aussi dépendre d’autres équipes, ou attendre plus longtemps une validation. Et ce résultat vaut pour une équipe et une période : les story points d’une équipe ne se comparent pas à ceux d’une autre.

## Cas d’usage {#cas-dusage}

| Situation | Ce que montre le graphique | Ce qu’on en conclut |
| --- | --- | --- |
| On demande une date pour un ticket de 5 points. | Les 5 points vont de 0,7 à 102,3 jours. | Ne pas déduire de date de l’estimation : annoncer le délai du SLE, avec sa probabilité. |
| L’équipe passe beaucoup de temps à départager 3 et 5 points. | Les deux colonnes se recouvrent et leurs médianes sont inversées. | La distinction n’aide pas à prévoir : simplifier l’échelle, ou garder l’échange et laisser le chiffre. |
| On veut une limite de taille avant d’accepter un ticket dans un sprint. | 22 tickets de 1 point sur 24 tiennent dans un sprint, contre 6 tickets de 8 points sur 20. | Découper les tickets de 8 points avant de les engager. |
| On pense que les blocages faussent les estimations. | Avec Temps de blocage sur Exclu, la corrélation ne bouge pas. | L’écart vient d’ailleurs : regarder les étapes et les attentes. |
| Un ticket de 2 points a duré 49,7 jours. | Un point isolé tout en haut de sa colonne. | Un cas à comprendre avec l’équipe, pas une raison de réviser toutes les estimations. |

## Signaux à surveiller {#signaux-a-surveiller}

| Signal | Ce qu’il peut indiquer |
| --- | --- |
| Des colonnes qui se recouvrent largement | L’estimation ne prévoit pas la durée : l’attente pèse plus que la taille. |
| Des médianes qui montent puis redescendent | Des valeurs mal distinguées, ou des tickets de nature différente dans la même colonne. |
| Des médianes qui montent régulièrement, avec peu de chevauchement | Un ordre de grandeur utilisable, à vérifier de temps en temps. |
| Une colonne très étalée | Des tickets très différents sous la même estimation : les ouvrir et comparer leurs étapes. |
| Beaucoup de points au-dessus de la ligne 1 sprint | Des tickets trop gros, ou qui attendent : le sprint ne suffit pas à les finir. |
| Des points orange nombreux en haut d’une colonne | Des blocages qui allongent ces tickets : comparer avec Temps de blocage sur Exclu. |
| La mention « faible volume » | Trop peu de tickets pour conclure : élargir la période ou ignorer la colonne. |

## L’analyse d’Alice {#lanalyse-dalice}

Sur ce graphique, Alice compare les estimations aux durées et dit si elles peuvent servir à planifier. Son rapport rappelle en tête la période, le nombre de tickets, les estimations jugées fiables, les types de tickets et les filtres. Si la période du graphique est plus longue, une note précise que l’analyse est limitée aux 3 derniers mois. Le rapport comprend :

- **Synthèse** : le lien entre story points et temps de cycle, ticket par ticket puis sur les médianes, et la conclusion pour la planification.
- **Analyse par estimation de Story Points** : pour chaque valeur, sa fiabilité, son nombre de tickets, les temps de cycle médian et moyen, le minimum et le maximum, et la dispersion, c’est-à-dire l’écart entre les deux.
- **Valeurs aberrantes extrêmes** : les tickets les plus longs, avec une hypothèse sur leur cause.
- **SLE recommandé par estimation** : un délai par valeur, avec un niveau de confiance.
- **Risques identifiés**, avec leur probabilité et leur impact, **Questions de rétrospective** et **Limites de l’analyse**. Dans l’exemple ci-dessous, le rapport ne contient pas de recommandations.

Le rapport se télécharge en HTML ou en PDF.

<figure>

![L’analyse d’Alice : le tableau par valeur de story points et les valeurs extrêmes](/img/fiches/graphique-poids-tickets-temps-cycle/figure-105.png)

<figcaption>Figure 105 – L’analyse d’Alice du graphique Poids des tickets vs Temps de Cycle</figcaption>
</figure>

**Exemple.** Sur les 3 derniers mois du graphique de la figure 100, Alice arrive à la même conclusion que FAP : les story points « ne constituent pas un prédicteur fiable ». Le lien est faible ticket par ticket (0,247). Il est fort sur les médianes (0,844), car une médiane efface l’étalement des durées. Elle relève que les tickets de 3 points ont une médiane plus haute que ceux de 5 points : 21,3 jours contre 12. En rétrospective, elle demande pourquoi.

**Comment s’en servir.** Partez de la synthèse et des questions de rétrospective, puis ouvrez les tickets correspondants sur le graphique. Vérifiez les chiffres avant de les citer, car dans l’exemple :

- L’en-tête annonce 187 tickets et 9 estimations, mais le tableau en totalise 95, pour 8 valeurs. Le tableau porte sur les 3 derniers mois ; le graphique, sur toute la période, compte 186 tickets et 8 valeurs.
- L’en-tête compte six estimations fiables, avec au moins 10 tickets chacune. Le tableau n’en compte que cinq : les 13 points, avec 8 tickets, y sont classés « Indicatif ». La corrélation de 0,844 repose donc sur cinq médianes seulement.
- Le SLE recommandé est présenté comme une médiane. Ce n’en est pas une : pour 3 points, il est de 34 jours, alors que la médiane est de 21,3 jours. La note sous le tableau précise qu’il est proche du 85e percentile.
- La rubrique des valeurs extrêmes annonce des tickets de plus de 100 jours, mais deux des trois ont duré 51,4 et 49,7 jours.
- Alice évoque un blocage pour le ticket de 108 jours. La liste du graphique lui donne 0 jour bloqué dans le flux : cherchez plutôt l’attente dans ses étapes.
- Ses corrélations ne se comparent pas à celle du bandeau : ni la méthode (Pearson au lieu de Spearman), ni la période ne sont les mêmes.

Confrontez enfin le rapport au tableau [Signaux à surveiller](#signaux-a-surveiller), et parlez-en avec l’équipe à partir des questions de rétrospective.

## Bon à savoir {#bon-a-savoir}

- Le graphique montre des tickets terminés : dans les listes, chacun a une date de fin. Un ticket sans estimation n’a pas de colonne où se placer ; vérifiez la part des tickets estimés avant de conclure pour toute l’équipe.
- Le temps de cycle va de l’entrée dans la première étape en cours jusqu’à la fin du ticket. L’attente avant de commencer, le temps de réaction, n’est pas comptée.
- Ce graphique n’a pas de filtre d’étapes, alors que l’Histogramme du temps de flux laisse choisir la première et la dernière. Leur nombre de tickets et leur 85e percentile peuvent donc différer.
- Les durées sont en jours ouvrés, selon le calendrier du produit : voir [2.9 Les réglages du produit](./produit-reglages.md).
- Le P85 écrit sur le graphique est arrondi au jour supérieur ; le mode Tableau donne la valeur exacte. Pour 1 point, l’étiquette « 1 sprint = 10 j » peut le cacher : lisez-le dans le tableau.
- La liste titrée « 2 points sélectionnés » porte sur deux valeurs de story points, pas sur deux tickets : le nombre de tickets est entre parenthèses.
- Une estimation modifiée après coup fausse la lecture : comparez des tickets estimés avant de commencer.
- Les valeurs proposées à l’ouverture du graphique viennent des réglages par défaut du produit : voir [2.9 Les réglages du produit — Réglages par défaut](./produit-reglages.md#reglages-par-defaut).

## Voir aussi {#voir-aussi}

[2.5 Les graphiques](./produit-graphiques.md) · [2.5.3 Histogramme du temps de flux](./graphique-histogramme-temps-flux.md) · [2.5.5 Évolution du temps de flux](./graphique-evolution-temps-flux.md) · [2.5.13 Vélocité](./graphique-velocite.md) · [2.6 La liste des tickets](./produit-liste-tickets.md) · [2.7 La prévision](./produit-prevision.md) · [2.9 Les réglages du produit — Réglages par défaut](./produit-reglages.md#reglages-par-defaut)
