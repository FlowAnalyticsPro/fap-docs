---
id: graphique-flux-cumule
slug: /graphique-flux-cumule
title: "2.5.14 Flux cumulé"
sidebar_label: "2.5.14 Flux cumulé"
sidebar_position: 5.14
guide_version: "8.1"
video: P1XnU0zn9nI
---

## À quoi sert ce graphique {#a-quoi-sert-ce-graphique}

Le Flux cumulé montre combien de tickets se trouvent dans chaque étape du flux, au fil du temps. Il répond à deux questions : le travail avance-t-il régulièrement d’une étape à l’autre, et où s’accumule-t-il ?

Il sert à voir un déséquilibre se former : une étape qui reçoit plus de travail qu’elle n’en laisse sortir s’élargit semaine après semaine, bien avant que les délais s’allongent.

Les autres graphiques regardent le flux autrement. Le [Vieillissement](./graphique-vieillissement.md) donne l’âge de chaque ticket en cours, à une date choisie : c’est lui qui dit quels tickets traiter en premier. Le [Flux par étape](./graphique-flux-par-etape.md) mesure le temps passé dans chaque étape par les tickets terminés. Le [Suivi du débit](./graphique-suivi-debit.md) compte les tickets terminés par période, sans montrer le travail encore en cours.

## Pour qui {#pour-qui}

- **Équipe, Scrum Master, coach agile** : repérer l’étape où le travail s’accumule, et en parler avant que les délais en souffrent.
- **Product Owner, responsable de livraison** : vérifier que l’équipe finit autant de travail qu’elle en commence.
- **Manager** : voir sur plusieurs semaines l’effet d’un changement d’organisation ou d’une limite de travail en cours.

## Comment y accéder {#comment-y-acceder}

En-tête du produit › Graphiques › Flux cumulé.

## Ce que vous voyez {#ce-que-vous-voyez}

<figure>

![Le Flux cumulé en cycle quotidien, avec le nombre de tickets de chaque étape le 22 septembre](/img/fiches/graphique-flux-cumule/figure-85.png)

<figcaption>Figure 85 – Le Flux cumulé</figcaption>
</figure>

| Élément | Ce qu’il montre |
| --- | --- |
| Les bandes de couleur | Une bande par étape, empilées dans l’ordre du flux : la première étape en haut, les étapes terminées en bas. L’épaisseur d’une bande est le nombre de tickets présents dans l’étape à cette date. |
| Le haut des bandes | Tous les tickets entrés dans le flux jusqu’à cette date, terminés compris. |
| La ligne rouge IN | La tendance des entrées : elle relie en ligne droite le total du premier jour à celui du dernier. |
| La ligne noire OUT | La tendance des sorties, tracée de la même façon à partir des tickets terminés. |
| IN moyen et OUT moyen | Sous le titre, le nombre moyen de tickets qui entrent et qui sortent à chaque cycle : par jour, par mois… |
| Les axes | Les dates (axe horizontal) et le nombre de tickets (axe vertical). |
| La légende | Les deux lignes, avec leur moyenne, puis les étapes, dans l’ordre des bandes. |
| La barre de navigation | Au-dessus du graphique, un aperçu de toute la période. |
| Sélection multiple | Au-dessus du graphique, l’interrupteur qui permet de lister les tickets de plusieurs dates à la fois. |
| Le panneau Filtres | À gauche : Période, Cycle et Étape(s), puis les filtres des tickets. La flèche ‹ replie le panneau. |

## Ce que vous pouvez faire {#ce-que-vous-pouvez-faire}

Les actions communes à tous les graphiques (filtrer, afficher le tableau, demander une analyse à Alice) sont décrites dans [2.5 Les graphiques](./produit-graphiques.md). La liste des tickets et la fiche détaillée d’un ticket fonctionnent comme pour le [Suivi du débit](./graphique-suivi-debit.md#ce-que-vous-pouvez-faire). Propres à ce graphique :

- **Choisir la période** : une période prédéfinie, de La semaine dernière à 6 derniers mois, Tout, ou Définir… pour choisir les dates.
- **Choisir le cycle** : Quotidien, Hebdomadaire, Toutes les 2 semaines, Toutes les 3 semaines, Mensuel ou Annuel. Quotidien montre chaque mouvement ; Mensuel lisse les bandes et fait ressortir la tendance. IN moyen et OUT moyen suivent le cycle choisi.
- **Choisir les étapes** : dans Étape(s), retirez une étape ou ajoutez-en une ; Toutes et Aucune sélectionnent ou vident la liste.
- **Lire le détail d’une date** : survolez-la pour voir le nombre de tickets de chaque étape et la valeur des lignes IN et OUT.
- **Zoomer sur une partie de la période** : faites glisser les poignées de la barre de navigation, ou la souris sur le graphique ; le bouton − revient à toute la période.
- **Lister les tickets d’une date** : cliquez sur le graphique à cette date. La liste s’ouvre à droite : elle donne les tickets arrivés dans une étape ce jour-là, regroupés par étape, et non tous ceux qui s’y trouvent. Elle est vide si rien n’a bougé.
- **Lister les tickets de plusieurs dates** : activez Sélection multiple, ou utilisez Maj + clic. La liste indique le nombre de dates sélectionnées et regroupe les tickets par date et par étape.
- **Exporter le graphique** : le bouton … l’exporte en image (PNG, JPG, SVG ou PDF) ou en données (JSON, CSV, XLSX, HTML ou PDF), ou l’imprime (Imprimer) ; l’icône voisine l’affiche en plein écran.

Les réglages du panneau Filtres s’appliquent avec le bouton Appliquer ; RÀZ filtres revient aux valeurs par défaut.

<figure>

![Le Flux cumulé en cycle mensuel, avec 28 tickets entrés et 26,8 tickets sortis par mois en moyenne](/img/fiches/graphique-flux-cumule/figure-86.png)

<figcaption>Figure 86 – Le même graphique, en cycle mensuel</figcaption>
</figure>

<figure>

![Les tickets de deux dates sélectionnées, regroupés par date et par étape, avec le détail du 7 septembre](/img/fiches/graphique-flux-cumule/figure-87.png)

<figcaption>Figure 87 – Les tickets de deux dates sélectionnées</figcaption>
</figure>

<figure>

![La fiche détaillée d’un ticket, avec son parcours étape par étape et l’infobulle du bouton Ouvrir le ticket dans Jira](/img/fiches/graphique-flux-cumule/figure-88.png)

<figcaption>Figure 88 – La fiche détaillée d’un ticket</figcaption>
</figure>

## Comment le lire {#comment-le-lire}

Lisez le graphique en quatre temps :

1. **Les lignes IN et OUT** : parallèles, l’équipe finit autant de tickets qu’il en arrive. Si elles s’écartent, le travail s’accumule ; si elles se rapprochent, il diminue.
2. **L’épaisseur des bandes** : cherchez celle qui s’élargit. Les tickets y entrent plus vite qu’ils n’en sortent : c’est là que se forme le goulot.
3. **La bande du dessous** : c’est l’étape suivante. Si elle s’amincit pendant que celle du dessus s’élargit, elle manque de travail alors que la précédente en déborde.
4. **Les paliers et les marches** : une longue ligne plate montre que rien n’avance, une marche haute que beaucoup de tickets ont avancé le même jour.

Regardez l’épaisseur d’une bande, pas la hauteur à laquelle elle se trouve : les bandes sont empilées, et l’une peut s’élever seulement parce que celles du dessous s’élargissent.

Les deux lignes donnent aussi des ordres de grandeur :

- **l’écart vertical** est le nombre de tickets entrés et pas encore terminés ;
- **l’écart horizontal** est le temps moyen qu’un ticket met à traverser le flux, en jours calendaires ;
- **la pente** est le rythme : celui des arrivées pour IN, celui des livraisons pour OUT.

Prenons la figure 85. Le 22 septembre, 136 tickets sont entrés dans le flux et 102 sont terminés : il en reste 34, dont 18 dans une seule étape, la validation. Huit jours plus tard, cette étape n’en compte plus que 3 : le 30 septembre, 18 tickets sont passés d’un coup à l’état terminé. Le travail n’a pas manqué, il a attendu, puis il est sorti par lot. Le même 22 septembre, les lignes IN et OUT valent 140,6 et 108,1, soit un écart de 32,5 tickets. Au rythme de 0,9 ticket par jour, un ticket met donc environ 36 jours, week-ends compris, pour traverser le flux.

La figure 86 montre ce que le cycle quotidien cache. En cycle quotidien, IN et OUT affichent tous deux 0,9 ticket par jour. En cycle mensuel, l’écart apparaît : 28 tickets entrent chaque mois et 26,8 sortent. Il est faible, mais il s’ajoute mois après mois.

Le graphique dit où le travail s’accumule, pas pourquoi ni depuis quand chaque ticket attend. Ouvrez ensuite le [Vieillissement](./graphique-vieillissement.md) pour savoir lesquels traiter en premier.

## Cas d’usage {#cas-dusage}

| Situation | Ce que montre le graphique | Ce qu’on en conclut |
| --- | --- | --- |
| L’équipe se sent débordée alors que son débit ne baisse pas. | Les lignes IN et OUT s’écartent semaine après semaine. | Il arrive plus de travail qu’il n’en sort : finir avant de commencer, et limiter le travail en cours. |
| Les tickets attendent longtemps une revue ou un test. | La bande de cette étape s’élargit, celle du dessous s’amincit. | Le goulot est là : y concentrer l’aide de l’équipe plutôt que d’y envoyer encore du travail. |
| L’équipe a limité son travail en cours il y a deux mois. | Les bandes des étapes en cours s’amincissent, puis restent stables. | La limite est tenue : confirmer l’effet sur les délais avec la [Tendance du temps de flux](./graphique-tendance-temps-flux.md). |
| Les livraisons arrivent toujours en fin de mois. | De longs paliers, puis une marche haute sur les étapes terminées. | Le travail attend d’être livré par lot : livrer plus souvent, en plus petites quantités. |
| On prépare la rétrospective. | Une bande commence à s’élargir à une date précise. | Cliquer sur cette date pour voir les tickets arrivés, puis chercher ce qui a changé : absence, nouvelle priorité, dépendance externe. |

## Signaux à surveiller {#signaux-a-surveiller}

| Signal | Ce qu’il peut indiquer |
| --- | --- |
| Une bande qui s’élargit sans revenir | Un goulot : une étape qui ne suit pas le rythme des précédentes. |
| Les lignes IN et OUT qui s’écartent | Plus de travail commencé que fini : les temps de flux vont s’allonger. |
| Une première bande qui s’épaissit | Des demandes qui arrivent plus vite que l’équipe ne peut les commencer. |
| Une bande presque absente | Une étape que les tickets sautent, ou qui manque de travail. |
| Des bandes plates pendant plusieurs jours ouvrés | Un blocage général, des absences ou des statuts qui ne sont pas mis à jour dans Jira. |
| Des marches hautes et espacées | Du travail qui avance par lots : fin de sprint, mise en production groupée. |
| Un saut brusque et isolé | Une mise à jour en masse ou un changement de workflow : vérifiez avant de conclure. |

## L’analyse d’Alice {#lanalyse-dalice}

Sur ce graphique, Alice juge la santé du flux dans son ensemble : l’équilibre entre les entrées et les sorties, le goulot et la régularité des livraisons. Son rapport rappelle en tête la période, le cycle, les étapes terminées, les types de tickets et les filtres. Si la période du graphique est plus longue, une note précise que l’analyse est limitée aux 3 derniers mois. Le rapport comprend :

- **Synthèse** : le rythme de livraison, l’équilibre entre IN et OUT, le travail en cours moyen et le point principal à retenir.
- **Santé du flux — loi de Little** : un verdict, le débit, l’encours moyen et le temps de cycle estimé qui en découle : l’encours divisé par le débit.
- **Le goulot** : l’étape où le travail s’est le plus accumulé, avec son encours moyen, son pic et sa tendance.
- **Schémas de livraison** : un flux régulier ou par lots, les livraisons notables et les périodes sans livraison.
- **Tendances des bandes** : pour chaque étape, active ou en attente, l’encours au début et à la fin de la période, et son évolution.
- **Alerte de fin de période** : le travail en cours au dernier jour, et le temps estimé avant de dépasser le SLE, le niveau de service attendu.
- **Risques identifiés**, avec leur probabilité et leur impact, **Recommandations**, classées par priorité, **Questions de rétrospective** et **Limites de l’analyse**.

Le rapport se télécharge en HTML ou en PDF.

<figure>

![L’analyse d’Alice du Flux cumulé, avec la synthèse et le verdict sur la santé du flux](/img/fiches/graphique-flux-cumule/figure-89.png)

<figcaption>Figure 89 – L’analyse d’Alice du Flux cumulé</figcaption>
</figure>

**Exemple.** Sur les 3 derniers mois du graphique de la figure 85, Alice juge la santé du flux préoccupante, alors que les entrées et les sorties s’équilibrent : 0,91 ticket par jour contre 0,93. L’encours moyen est de 19,7 tickets, soit un temps de cycle estimé à 21,1 jours. Elle désigne la validation comme goulot, avec un pic de 21 tickets fin septembre, puis relève que le travail s’accumule maintenant dans deux étapes d’attente : l’une passe de 1,4 à 5,4 tickets, l’autre de 4,6 à 6,4. Elle recommande de limiter le travail en cours et demande, en rétrospective, pourquoi les livraisons restent regroupées en gros lots.

**Comment s’en servir.** Partez du goulot et des tendances des bandes, puis retrouvez les mêmes étapes sur le graphique. Vérifiez les livraisons notables avant de les citer. Dans l’exemple, Alice compte 42 tickets livrés le 24 septembre, le premier jour de son analyse ; or le graphique n’en montre aucune trace ce jour-là, et les 85 livraisons qu’elle compte au total sont toutes visibles plus tard, à partir du 30 septembre. Dans l’alerte de fin de période, « tickets bloqués » désigne tous les tickets en cours, pas des tickets signalés comme bloqués. Confrontez enfin le rapport au tableau [Signaux à surveiller](#signaux-a-surveiller), et parlez-en avec l’équipe à partir des questions de rétrospective.

## Bon à savoir {#bon-a-savoir}

- Le graphique compte tous les jours, week-ends compris. Un petit palier de deux jours n’est donc pas un signal, et les durées lues sur le graphique ne se comparent pas directement aux temps de flux des autres graphiques, comptés en jours ouvrés.
- L’écart entre IN et OUT compte aussi les tickets qui attendent d’être commencés, si une étape À faire est affichée. L’encours d’Alice ne les compte pas : ses 21,1 jours et les 36 jours lus sur la figure 85 ne mesurent donc pas la même chose.
- Les lignes IN et OUT ne dépendent que du premier et du dernier jour de la période. Changez la période, et les moyennes changent.
- Un ticket est compté dans une seule étape à la fois : celle où il se trouve à cette date.
- Les étapes et leur ordre viennent du flux d’activité du produit : voir [2.9 Les réglages du produit — Flux d’activité](./produit-reglages.md#flux-dactivite). Une étape mal classée fausse la lecture.
- En mode Tableau, chaque colonne est une date : le nombre de tickets par étape, puis IN (toutes les étapes), OUT (étapes Done) et leurs tendances.
- Les valeurs proposées à l’ouverture du graphique viennent des réglages par défaut du produit : voir [2.9 Les réglages du produit — Réglages par défaut](./produit-reglages.md#reglages-par-defaut).

## Voir aussi {#voir-aussi}

[2.5 Les graphiques](./produit-graphiques.md) · [2.5.10 Vieillissement](./graphique-vieillissement.md) · [2.5.8 Flux par étape](./graphique-flux-par-etape.md) · [2.5.1 Suivi du débit](./graphique-suivi-debit.md) · [2.5.7 Tendance du temps de flux](./graphique-tendance-temps-flux.md) · [2.6 La liste des tickets](./produit-liste-tickets.md) · [2.9 Les réglages du produit — Réglages par défaut](./produit-reglages.md#reglages-par-defaut)
