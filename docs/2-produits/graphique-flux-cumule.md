---
id: graphique-flux-cumule
slug: /graphique-flux-cumule
title: "2.5.14 Flux cumulé"
sidebar_label: "2.5.14 Flux cumulé"
sidebar_position: 5.14
guide_version: "8.1"
---

## À quoi sert ce graphique {#a-quoi-sert-ce-graphique}

Le Flux cumulé montre la quantité de travail présente dans chaque étape du flux, au fil du temps. Il répond à deux questions : le travail avance-t-il régulièrement d’une étape à l’autre, et où s’accumule-t-il ?

Il sert à voir un déséquilibre se former : une étape qui reçoit plus de travail qu’elle n’en laisse sortir s’élargit semaine après semaine, bien avant que les délais s’allongent.

Les autres graphiques regardent le flux autrement. Le [Vieillissement](./graphique-vieillissement.md) donne l’âge de chaque ticket en cours, à une date choisie : c’est lui qui dit quels tickets traiter en premier. Le [Flux par étape](./graphique-flux-par-etape.md) mesure le temps passé dans chaque étape par les tickets terminés. Le [Suivi du débit](./graphique-suivi-debit.md) compte les tickets terminés par période, sans montrer le travail encore en cours.

## Pour qui {#pour-qui}

- **Équipe, Scrum Master, coach agile** : repérer l’étape où le travail s’accumule, et en parler avant que les délais en souffrent.
- **Product Owner, responsable de livraison** : vérifier que l’équipe finit autant de travail qu’elle en commence.
- **Manager** : voir sur plusieurs semaines l’effet d’un changement d’organisation ou d’une limite de travail en cours.

## Comment y accéder {#comment-y-acceder}

En-tête du produit › Graphiques › Flux cumulé.

## Ce que vous voyez {#ce-que-vous-voyez}

À COMPLÉTER D’APRÈS LA PRISE : bandes, ordre, couleurs, légende, axes, infobulle, Sélection multiple.

| Élément | Ce qu’il montre |
| --- | --- |
| Les bandes de couleur | Le travail présent dans chaque étape. Plus la bande est épaisse, plus l’étape contient de travail. |
| Le panneau Filtres | À gauche : les réglages du graphique, puis les filtres des tickets. La flèche ‹ replie le panneau. |

## Ce que vous pouvez faire {#ce-que-vous-pouvez-faire}

Les actions communes à tous les graphiques (filtrer, afficher le tableau, voir le détail d’un ticket) sont décrites dans [2.5 Les graphiques](./produit-graphiques.md). La liste des tickets et la fiche détaillée d’un ticket fonctionnent comme pour le [Suivi du débit](./graphique-suivi-debit.md#ce-que-vous-pouvez-faire). Propres à ce graphique :

À COMPLÉTER D’APRÈS LA PRISE.

## Comment le lire {#comment-le-lire}

Lisez le graphique de gauche à droite, en quatre temps :

1. **L’ensemble du travail en cours** : regardez l’épaisseur totale des étapes en cours. Stable, l’équipe finit autant qu’elle commence. Si elle augmente, elle commence plus qu’elle ne finit.
2. **Chaque bande** : cherchez celle qui s’élargit. Le travail y entre plus vite qu’il n’en sort : c’est là que se forme le goulot.
3. **La bande suivante** : si elle s’amincit pendant que la précédente s’élargit, l’étape d’après manque de travail alors que celle d’avant en déborde.
4. **Les paliers et les sauts** : des bandes plates montrent un travail qui n’avance plus, un saut brusque un passage par lots ou une mise à jour en masse.

Regardez l’épaisseur d’une bande, pas la hauteur à laquelle elle se trouve : les bandes sont empilées, et l’une peut s’élever seulement parce que celles du dessous s’élargissent.

Le graphique dit où le travail s’accumule, pas pourquoi ni sur quels tickets. Ouvrez ensuite le [Vieillissement](./graphique-vieillissement.md) pour savoir lesquels traiter en premier.

## Cas d’usage {#cas-dusage}

| Situation | Ce que montre le graphique | Ce qu’on en conclut |
| --- | --- | --- |
| L’équipe se sent débordée alors que son débit ne baisse pas. | L’épaisseur totale des étapes en cours augmente semaine après semaine. | Elle commence plus de travail qu’elle n’en finit : finir avant de commencer, et limiter le travail en cours. |
| Les tickets attendent longtemps une revue ou un test. | La bande de cette étape s’élargit, la suivante s’amincit. | Le goulot est là : y concentrer l’aide de l’équipe plutôt que d’y envoyer encore du travail. |
| L’équipe a limité son travail en cours il y a deux mois. | Les bandes des étapes en cours s’amincissent, puis restent stables. | La limite est tenue : confirmer l’effet sur les délais avec la [Tendance du temps de flux](./graphique-tendance-temps-flux.md). |
| On prépare la rétrospective. | Une bande commence à s’élargir à une date précise. | Chercher ce qui a changé à ce moment-là : absence, nouvelle priorité, dépendance externe. |

## Signaux à surveiller {#signaux-a-surveiller}

| Signal | Ce qu’il peut indiquer |
| --- | --- |
| Une bande qui s’élargit sans revenir | Un goulot : une étape qui ne suit pas le rythme des précédentes. |
| Toutes les étapes en cours qui s’élargissent | Trop de travail commencé en même temps : les temps de flux vont s’allonger. |
| Une bande presque absente | Une étape que les tickets sautent, ou qui manque de travail. |
| Des bandes plates pendant plusieurs jours | Un blocage général, des absences ou des statuts qui ne sont pas mis à jour dans Jira. |
| Des marches d’escalier | Du travail qui passe par lots : fin de sprint, mise en production groupée. |
| Un saut brusque et isolé | Une mise à jour en masse ou un changement de workflow : vérifiez avant de conclure. |

## L’analyse d’Alice {#lanalyse-dalice}

À COMPLÉTER D’APRÈS LA PRISE.

## Bon à savoir {#bon-a-savoir}

- Les étapes et leur ordre viennent du flux d’activité du produit : voir [2.9 Les réglages du produit — Flux d’activité](./produit-reglages.md#flux-dactivite). Une étape mal classée fausse la lecture.
- Les valeurs proposées à l’ouverture du graphique viennent des réglages par défaut du produit : voir [2.9 Les réglages du produit — Réglages par défaut](./produit-reglages.md#reglages-par-defaut).

## Voir aussi {#voir-aussi}

[2.5 Les graphiques](./produit-graphiques.md) · [2.5.10 Vieillissement](./graphique-vieillissement.md) · [2.5.8 Flux par étape](./graphique-flux-par-etape.md) · [2.5.1 Suivi du débit](./graphique-suivi-debit.md) · [2.5.7 Tendance du temps de flux](./graphique-tendance-temps-flux.md) · [2.6 La liste des tickets](./produit-liste-tickets.md) · [2.9 Les réglages du produit — Réglages par défaut](./produit-reglages.md#reglages-par-defaut)
