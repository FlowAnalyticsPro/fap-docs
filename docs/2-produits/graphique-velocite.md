---
id: graphique-velocite
slug: /graphique-velocite
title: "2.5.13 Vélocité"
sidebar_label: "2.5.13 Vélocité"
sidebar_position: 5.13
guide_version: "8.1"
video: b56jBYVlrpw
---

## À quoi sert ce graphique {#a-quoi-sert-ce-graphique}

La Vélocité compare, sprint après sprint, le travail engagé au début du sprint et le travail terminé à la fin. Elle répond à deux questions : combien de travail l’équipe termine-t-elle habituellement en un sprint, et tient-elle ce qu’elle prévoit ?

Elle sert à préparer le prochain sprint : la vélocité des derniers sprints donne une base pour décider de ce que l’équipe peut prendre.

La Vélocité compare les sprints entre eux ; le [Sprint Burnup](./graphique-sprint-burnup.md) et le [Sprint Burndown](./graphique-sprint-burndown.md) regardent l’intérieur d’un seul sprint. Quand un sprint s’écarte des autres, ouvrez-les pour voir ce qui s’est passé, jour après jour. Le [Suivi du débit](./graphique-suivi-debit.md) compte les tickets terminés par période, sans tenir compte des sprints ni de ce qui était prévu.

## Pour qui {#pour-qui}

- **Équipe** : décider au Sprint Planning d’une quantité de travail réaliste, à partir de ce qu’elle a vraiment terminé.
- **Scrum Master, coach agile** : repérer un engagement régulièrement trop élevé ou une vélocité instable, et en parler en rétrospective.
- **Product Owner** : estimer combien de sprints demande une partie du backlog, avec une fourchette plutôt qu’un chiffre unique.

## Comment y accéder {#comment-y-acceder}

En-tête du produit › Graphiques › Vélocité.

## Ce que vous voyez {#ce-que-vous-voyez}

<figure>

![La Vélocité de sept sprints en story points, avec le détail d’un sprint : engagement, vélocité, vélocité moyenne et prédictibilité](/img/fiches/graphique-velocite/figure-80.png)

<figcaption>Figure 80 – La Vélocité</figcaption>
</figure>

| Élément | Ce qu’il montre |
| --- | --- |
| La colonne Engagement | En bleu clair, le travail prévu au début du sprint. |
| La colonne Vélocité | En bleu foncé, devant la première, le travail terminé à la fin du sprint. |
| La courbe Vélocité moyenne | La moyenne des vélocités, du premier sprint affiché jusqu’au sprint concerné. |
| La courbe Prédictibilité du sprint | En pointillés, la vélocité rapportée à l’engagement, en pourcentage. Elle se lit sur l’axe de droite. |
| Les lignes 50 % et 80 % | Deux repères pour lire la prédictibilité. |
| Les axes | Les sprints, du plus ancien au plus récent (axe horizontal), le travail, dans l’unité choisie (axe de gauche), et la prédictibilité (axe de droite). |
| Sélection multiple | Au-dessus du graphique, l’interrupteur qui permet de lister les tickets de plusieurs colonnes à la fois. |
| Le panneau Filtres | À gauche : Unité (champ) et Sprint(s), puis les filtres des tickets. La flèche ‹ replie le panneau. |

## Ce que vous pouvez faire {#ce-que-vous-pouvez-faire}

Les actions communes à tous les graphiques (filtrer, afficher le tableau, voir le détail d’un ticket) sont décrites dans [2.5 Les graphiques](./produit-graphiques.md). La liste des tickets et la fiche détaillée d’un ticket fonctionnent comme pour le [Suivi du débit](./graphique-suivi-debit.md#ce-que-vous-pouvez-faire). Propres à ce graphique :

- **Choisir l’unité** : dans Unité (champ), mesurez le travail en Story Points, en nombre de Tickets, ou avec un autre champ de vos tickets.
- **Choisir les sprints** : dans Sprint(s), cochez ceux à comparer, puis Appliquer. Sélectionner tous les coche en une fois. Désélectionner tous ne garde que le plus récent : il en faut au moins un.
- **Filtrer les tickets** : type, priorité, résolution, feature, version, composant, label et story points, puis Appliquer. RÀZ filtres revient aux valeurs par défaut.
- **Lire le détail d’un sprint** : survolez-le pour voir son engagement, sa vélocité, sa vélocité moyenne et sa prédictibilité.
- **Lister les tickets d’une colonne** : cliquez dessus. La liste s’ouvre à droite. La colonne Vélocité donne les tickets terminés, la colonne Engagement les tickets prévus. Le titre de la liste rappelle le sprint et la colonne choisis.
- **Lister les tickets de plusieurs colonnes** : activez Sélection multiple, ou utilisez Maj + clic. La liste indique le nombre de colonnes sélectionnées et regroupe les tickets par colonne.
- **Masquer une série** : cliquez sur son nom dans la légende, par exemple Engagement pour ne garder que la vélocité. L’échelle s’adapte. Un second clic la réaffiche.
- **Exporter le graphique** : le bouton … l’exporte en image (PNG, JPG, SVG ou PDF) ou en données (JSON, CSV, XLSX, HTML ou PDF), ou l’imprime (Imprimer) ; l’icône voisine l’affiche en plein écran.

<figure>

![Six sprints mesurés en nombre de tickets, avec les boutons RÀZ filtres et Appliquer](/img/fiches/graphique-velocite/figure-81.png)

<figcaption>Figure 81 – Six sprints, en nombre de tickets</figcaption>
</figure>

<figure>

![Les tickets des colonnes Vélocité de trois sprints, regroupés par colonne](/img/fiches/graphique-velocite/figure-82.png)

<figcaption>Figure 82 – Les tickets de plusieurs colonnes sélectionnées</figcaption>
</figure>

<figure>

![La fiche détaillée d’un ticket terminé après avoir traversé trois sprints, avec l’infobulle du bouton Ouvrir le ticket dans Jira](/img/fiches/graphique-velocite/figure-83.png)

<figcaption>Figure 83 – La fiche détaillée d’un ticket</figcaption>
</figure>

## Comment le lire {#comment-le-lire}

Lisez le graphique en quatre temps :

1. **La vélocité, sprint après sprint** : est-elle stable, en hausse, en baisse ? Regardez l’ensemble des sprints, pas seulement le dernier.
2. **L’écart entre l’engagement et la vélocité** : c’est la prédictibilité. À 100 %, l’équipe a terminé autant qu’elle avait prévu. Si l’écart se répète dans le même sens, c’est la façon de planifier qu’il faut revoir, pas un sprint en particulier.
3. **La dispersion** : l’écart entre le sprint le plus faible et le plus fort. Plus il est grand, moins la moyenne aide à prévoir.
4. **La vélocité moyenne** : un ordre de grandeur pour le prochain sprint, à corriger selon les absences et les jours fériés.

Prenez la figure 81. Sur six sprints, l’équipe s’est engagée sur 178 tickets et en a terminé 96, soit 16 par sprint en moyenne. Au sprint 142, elle termine les 27 tickets prévus : 100 %. Au sprint 143, elle n’en prévoit que 8 et en termine 11, soit 138 % : du travail a été ajouté en cours de sprint. Au sprint 144, elle remonte à 37 tickets et en termine 11, soit 30 %. La vélocité est la même aux sprints 143 et 144 : ce qui a changé, c’est l’engagement. C’est donc de la planification qu’il faut parler, pas du rythme de l’équipe.

Une prédictibilité de 100 % n’est pas un but en soi : il suffit de prévoir peu pour l’atteindre. Lisez-la toujours avec la vélocité.

Un sprint en cours n’est pas terminé : sa vélocité peut encore augmenter. Ne le comparez pas aux autres.

La vélocité est propre à une équipe : ses story points ne valent pas ceux d’une autre. Elle sert à prévoir, pas à comparer des équipes ni à fixer un objectif. Une équipe à qui l’on demande d’augmenter sa vélocité finit souvent par augmenter ses estimations.

## Cas d’usage {#cas-dusage}

| Situation | Ce que montre le graphique | Ce qu’on en conclut |
| --- | --- | --- |
| L’équipe prépare le prochain sprint. | Une vélocité proche d’un sprint à l’autre. | S’engager autour de la moyenne, en tenant compte des absences. |
| L’équipe ne termine jamais ce qu’elle prévoit. | Un engagement au-dessus de la vélocité à chaque sprint. | Partir de la vélocité passée plutôt que de l’envie de tout prendre, et garder une marge pour les imprévus. |
| Le Product Owner veut savoir quand une partie du backlog sera finie. | Des sprints faibles et des sprints forts. | Calculer deux scénarios, avec la vélocité basse et la vélocité haute, puis confirmer avec [la prévision](./produit-prevision.md). |
| Un sprint est très en dessous des autres. | Un seul creux, puis un retour au niveau habituel. | Chercher la cause de ce sprint avec le Sprint Burnup, sans changer la façon de planifier. |
| L’équipe a changé de composition. | Une vélocité qui change de niveau et s’y maintient. | Ne garder que les sprints d’après le changement pour prévoir la suite. |

## Signaux à surveiller {#signaux-a-surveiller}

| Signal | Ce qu’il peut indiquer |
| --- | --- |
| Une prédictibilité sous 50 % plusieurs sprints de suite | Une planification optimiste, des imprévus non comptés ou du travail reporté de sprint en sprint. |
| Une prédictibilité au-dessus de 100 % | Un engagement trop prudent, ou beaucoup de travail ajouté en cours de sprint. |
| Une vélocité en dents de scie | Des tickets trop gros, finis juste avant ou juste après la fin du sprint. |
| Une vélocité qui baisse plusieurs sprints de suite | Des blocages, de la dette technique, des interruptions ou une équipe réduite. |
| Une vélocité qui monte en story points, mais pas en tickets | Des estimations qui augmentent, plutôt que davantage de travail terminé. |
| Un engagement qui varie beaucoup d’un sprint à l’autre | Des sprints préparés sans regarder les précédents. |

## L’analyse d’Alice {#lanalyse-dalice}

Sur ce graphique, Alice compare l’engagement et la vélocité de chaque sprint et propose une base pour planifier le suivant. Son rapport rappelle en tête la vélocité moyenne, les types de tickets et les filtres. Une note peut préciser que l’analyse est limitée aux 3 derniers mois. Le rapport comprend :

- **Synthèse** : la prédictibilité, l’écart entre ce qui est prévu et ce qui est terminé, et la conclusion principale.
- **Vue d’ensemble** : la vélocité moyenne, l’engagement moyen et la prédictibilité moyenne, avec une appréciation de chacune.
- **Phases** : les périodes qui se distinguent, avec leur prédictibilité moyenne.
- **Engagement vs vélocité par sprint** : pour chaque sprint, l’engagement, la vélocité, l’écart, la prédictibilité, la moyenne cumulée et un statut.
- **Base de planification recommandée** : la fourchette conseillée pour le prochain sprint, et ce qui la justifie.
- **Risques identifiés**, avec leur probabilité et leur impact, **Recommandations**, classées par priorité, **Questions de rétrospective** et **Limites de l’analyse**.

Le rapport se télécharge en HTML ou en PDF.

<figure>

![L’analyse d’Alice de la Vélocité, avec l’engagement, la vélocité, l’écart et le statut de chaque sprint](/img/fiches/graphique-velocite/figure-84.png)

<figcaption>Figure 84 – L’analyse d’Alice de la Vélocité</figcaption>
</figure>

**Exemple.** Sur les six sprints de la figure 81, Alice relève un engagement moyen de 29,7 tickets pour une vélocité moyenne de 16. Elle recommande de s’engager sur 14 à 16 tickets au prochain sprint, et de ne pas reprendre en bloc les 26 tickets non terminés du sprint 144. Elle signale aussi que la prédictibilité moyenne, 66,2 %, est trompeuse : elle mélange des sprints à 28 % et à 138 %. Parmi ses questions de rétrospective : pourquoi s’être engagé sur 37 tickets juste après un sprint à 8 ?

**Comment s’en servir.** Partez de la base de planification recommandée et confrontez-la à ce que vous savez du prochain sprint : absences, jours fériés, travail déjà commencé. Dans l’exemple, les deux derniers sprints se terminent à 11 tickets : le bas de la fourchette est plus sûr. Comparez ensuite les phases au tableau [Signaux à surveiller](#signaux-a-surveiller), puis parlez-en avec l’équipe à partir des questions de rétrospective. Alice ne connaît ni les absences ni les ajouts en cours de sprint : elle le précise dans les limites de l’analyse.

## Bon à savoir {#bon-a-savoir}

- Un ticket ne compte dans la vélocité que lorsqu’il est terminé : un travail « presque fini » compte pour zéro dans ce sprint.
- La vélocité moyenne dépend des sprints cochés : elle part du premier sprint affiché. Elle change donc si vous en ajoutez ou en retirez.
- La prédictibilité moyenne de plusieurs sprints peut tromper : un sprint à 138 % en compense un autre à 30 %. Regardez chaque sprint.
- En story points, les gros tickets pèsent plus ; en nombre de tickets, tous comptent autant. Comparez les deux lectures avant de conclure.
- En mode Tableau, chaque colonne est un sprint, avec l’engagement, la vélocité, la prédictibilité et la moyenne.
- Les valeurs proposées à l’ouverture du graphique viennent des réglages par défaut du produit : voir [2.9 Les réglages du produit — Réglages par défaut](./produit-reglages.md#reglages-par-defaut).

## Voir aussi {#voir-aussi}

[2.5 Les graphiques](./produit-graphiques.md) · [2.5.11 Sprint Burnup](./graphique-sprint-burnup.md) · [2.5.12 Sprint Burndown](./graphique-sprint-burndown.md) · [2.5.1 Suivi du débit](./graphique-suivi-debit.md) · [2.5.17 Poids des tickets vs Temps de Cycle](./graphique-poids-tickets-temps-cycle.md) · [2.4 Les tableaux de bord](./produit-tableaux-de-bord.md) — carte Prédict. Scrum · [2.7 La prévision](./produit-prevision.md) · [2.9 Les réglages du produit — Réglages par défaut](./produit-reglages.md#reglages-par-defaut)
