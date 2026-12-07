---
id: graphique-suivi-debit
slug: /graphique-suivi-debit
title: "2.5.1 Suivi du débit"
sidebar_label: "2.5.1 Suivi du débit"
sidebar_position: 5.01
guide_version: "8.1"
video: 3ZrzpU78cp4
---

## À quoi sert ce graphique {#a-quoi-sert-ce-graphique}

Le Suivi du débit montre combien de tickets l’équipe termine à chaque période : chaque semaine, toutes les 2 semaines, chaque mois… Il répond à deux questions : à quel rythme livrons-nous, et ce rythme est-il stable ?

C’est le graphique de référence pour parler de livraison sans estimation. Le débit passé est aussi la matière première de la prévision : plus il est régulier, plus la prévision est fiable.

## Pour qui {#pour-qui}

- **Scrum Master, coach agile** : suivre la régularité du rythme, repérer les ruptures et en parler en rétrospective.
- **Product Owner, responsable de livraison** : savoir ce que l’équipe termine habituellement avant de s’engager sur un périmètre ou une date.
- **Manager** : voir l’effet d’un changement (composition de l’équipe, organisation, outillage) sur la livraison.

## Comment y accéder {#comment-y-acceder}

En-tête du produit › Graphiques › Suivi du débit.

## Ce que vous voyez {#ce-que-vous-voyez}

<figure>

![Le Suivi du débit, cycle hebdomadaire](/img/fiches/graphique-suivi-debit/figure-26.png)

<figcaption>Figure 26 – Le Suivi du débit, cycle hebdomadaire</figcaption>
</figure>

| Élément | Ce qu’il montre |
| --- | --- |
| Les barres | Le nombre de tickets terminés à chaque période. Chaque barre est découpée selon le choix de Grouper par. |
| La courbe Moyenne | La moyenne cumulée : le débit moyen par période depuis la première période affichée. Elle se stabilise à mesure que les périodes s’ajoutent. |
| Les lignes 25 %, 50 %, 75 %, 85 % et 98 % | Les centiles du débit, avec leur valeur en tickets : 85 % des périodes ont livré au plus la valeur de la ligne 85 %. |
| Les lignes LCL et UCL | Les limites de contrôle, basse et haute : la plage dans laquelle le débit varie normalement. |
| Les lignes LNPL et UNPL | Les limites naturelles du processus, basse et haute. Une période au-delà mérite qu’on en cherche la cause. |
| La légende | Chaque élément du graphique, avec sa valeur en tickets pour les lignes. |
| La barre de navigation | Au-dessus du graphique, un aperçu de toute la période. |
| Sélection multiple | Au-dessus du graphique, l’interrupteur qui permet de lister les tickets de plusieurs périodes à la fois. |
| Le type de distribution | Sous le graphique, la forme de la distribution du débit, qui indique si sa variabilité est maîtrisée. |
| Le panneau Filtres | À gauche : Période, Cycle, Débit par, Étape, Grouper par, puis les filtres des tickets. La flèche ‹ replie le panneau. |

## Ce que vous pouvez faire {#ce-que-vous-pouvez-faire}

Les actions communes à tous les graphiques (filtrer, afficher le tableau, voir le détail d’un ticket, demander une analyse à Alice) sont décrites dans [2.5 Les graphiques](./produit-graphiques.md). Propres à ce graphique :

- **Choisir la période** : une période prédéfinie, Tout, ou Définir… pour choisir les dates.
- **Choisir le cycle**, c’est-à-dire la durée de chaque barre : Quotidien, Hebdomadaire, Toutes les 2 semaines, Toutes les 3 semaines, Mensuel ou Annuel.
- **Choisir ce qui compte comme terminé** avec Débit par :
  - **Étape** : un ticket compte quand il atteint l’étape choisie dans la liste Étape ;
  - **Statut** : un ticket compte quand il atteint la catégorie choisie dans la liste Statut : À faire, En cours ou Terminé.
- **Découper les barres** avec Grouper par : type de tickets, priorité, résolution, feature, version, classe de service ou label, et selon le projet composant.
- **Filtrer les tickets** : type, priorité, résolution, feature, version, classe de service, label et story points, et selon le projet composant ou sprint, puis Appliquer. RÀZ filtres revient aux valeurs par défaut.
- **Lire le détail d’une barre** : survolez-la pour voir son nombre de tickets par groupe et la moyenne cumulée à cette date.
- **Lister les tickets d’une période** : cliquez sur une barre. La liste s’ouvre à droite. Vous pouvez y rechercher un ticket, filtrer par type, trier chaque colonne et choisir les colonnes affichées avec Colonnes. Les icônes en haut de la liste la placent à côté du graphique ou dans une fenêtre que vous pouvez déplacer.
- **Voir le détail d’un ticket** : cliquez sur un ticket de la liste. Sa fiche détaillée donne ses temps de traversée, de réaction et de cycle, son efficience et le temps passé à chaque étape, puis sa planification, sa classification et son suivi. Les flèches passent au ticket précédent ou suivant, et le bouton Ouvrir le ticket dans Jira l’ouvre dans Jira.
- **Lister les tickets de plusieurs périodes** : activez Sélection multiple, puis Maj + clic sur d’autres barres. La liste indique le nombre de périodes sélectionnées et regroupe les tickets par période.
- **Comprendre le type de distribution** : cliquez sur le ⓘ à côté. Une fenêtre en explique les impacts et les actions recommandées.
- **Exporter le graphique** : le bouton … l’exporte en image (Image) ou en données (Data), ou l’imprime (Imprimer) ; l’icône voisine l’affiche en plein écran.

<figure>

![Les tickets de deux semaines sélectionnées](/img/fiches/graphique-suivi-debit/figure-27.png)

<figcaption>Figure 27 – Les tickets de deux semaines sélectionnées</figcaption>
</figure>

<figure>

![La fiche détaillée d’un ticket](/img/fiches/graphique-suivi-debit/figure-29.png)

<figcaption>Figure 29 – La fiche détaillée d’un ticket</figcaption>
</figure>

## Comment le lire {#comment-le-lire}

Lisez le graphique de gauche à droite, en quatre temps :

1. **Le niveau** : la ligne 50 % donne le débit habituel de l’équipe, la courbe Moyenne sa tendance.
2. **La régularité** : la plupart des barres tiennent-elles entre les lignes 25 % et 85 % ? Plus l’écart entre ces deux lignes est faible, plus le rythme est prévisible.
3. **Les exceptions** : une barre au-delà des limites (UNPL, UCL) ou à zéro n’est pas une variation ordinaire. Cherchez-en la cause avant d’en tirer une tendance.
4. **La composition** : avec Grouper par, regardez ce qui remplit les barres et comment cette composition évolue.

Comparez des périodes comparables : la dernière période est souvent incomplète, puisqu’elle est encore en cours.

## Cas d’usage {#cas-dusage}

| Situation | Ce que montre le graphique | Ce qu’on en conclut |
| --- | --- | --- |
| Le Product Owner prépare une release et doit annoncer ce qui tiendra dans le prochain trimestre. | Un débit hebdomadaire le plus souvent entre 3 et 12 tickets, avec une médiane à 6. | S’engager sur le bas de la fourchette, et confirmer la date avec [la prévision](./produit-prevision.md) plutôt qu’avec la moyenne. |
| Deux semaines de septembre dépassent nettement les autres. | Deux barres à 17 et 19 tickets, au-dessus de la limite UNPL (16). | Les sélectionner avec Sélection multiple pour voir leurs tickets : une fermeture en masse ou un nettoyage du backlog ne reflète pas le rythme réel. |
| L’équipe a limité son travail en cours il y a deux mois. | Les barres des dernières semaines sont plus régulières, et la moyenne se stabilise. | Le changement porte ses fruits : le garder, et le revoir en rétrospective dans quelques semaines. |
| Les parties prenantes trouvent que « l’équipe livre moins de fonctionnalités ». | Un débit stable, mais des barres remplies surtout de travail technique, avec de moins en moins de fonctionnalités. | Le sujet n’est pas la vitesse mais la nature du travail : en parler avec le Product Owner. |

## Signaux à surveiller {#signaux-a-surveiller}

| Signal | Ce qu’il peut indiquer |
| --- | --- |
| Des barres très irrégulières, un écart large entre 25 % et 85 % | Du travail livré par lots (fin de sprint, mise en production groupée), des tickets de tailles très différentes, trop de travail en cours. |
| Une barre au-delà de UNPL ou de UCL | Un événement exceptionnel : fermeture en masse, nettoyage du backlog, régularisation de tickets anciens. |
| Une ou plusieurs périodes à zéro | Une interruption (congés, gel des livraisons), un blocage, ou des tickets qui n’atteignent pas l’étape choisie. |
| Une moyenne qui baisse période après période | Une baisse durable de la capacité, plus de travail invisible (support, incidents), ou des tickets plus gros. |
| Une part de bugs qui augmente | Une dette de qualité qui prend la place du travail planifié. |
| Une part de fonctionnalités qui fond au profit du travail technique | Du travail technique qui retarde la valeur livrée aux utilisateurs. |
| Un débit en hausse soudaine sans changement d’équipe | Des tickets découpés plus finement, ou un changement de workflow : vérifiez les réglages avant de conclure. |

## L’analyse d’Alice {#lanalyse-dalice}

Sur ce graphique, Alice produit un rapport en plusieurs parties :

- **Synthèse** : le débit habituel, sa tendance et le point principal à retenir.
- **Profil de débit** : le débit typique (P50), l’écart interquartile (P25 – P75), l’étendue et la volatilité d’un cycle à l’autre.
- **Prédictibilité** : un verdict, la capacité engageable (P85), le plafond (P98) et le ratio de dispersion P85 / P50.
- **Stabilité statistique (Wheeler)** : un verdict et les cycles hors limites, avec leurs causes possibles.
- **Tendance** : la direction, à partir de la moyenne cumulée du premier et du dernier cycle.
- **Composition du débit** : le type de ticket dominant, la part des bugs et son évolution.
- **Risques identifiés**, **Recommandations** classées par priorité, **Questions pour la rétrospective** et **Limites de l’analyse**.

Le rapport se télécharge en HTML ou en PDF.

<figure>

![L’analyse d’Alice du Suivi du débit](/img/fiches/graphique-suivi-debit/figure-28.png)

<figcaption>Figure 28 – L’analyse d’Alice du Suivi du débit</figcaption>
</figure>

**Exemple.** Le graphique de la figure 26 couvre toute l’année, mais aucun ticket n’y est terminé depuis juillet. Alice limite son analyse aux 3 derniers mois, soit 14 semaines : elle relève un débit nul sur toute la période et juge la prédictibilité impossible à évaluer. Elle y voit deux risques, un flux bloqué ou une étape de fin qui ne correspond pas à la fin réelle du travail, et recommande d’abord de vérifier le paramétrage du workflow, puis d’auditer le travail en cours et les blocages. Pour une analyse du rythme habituel, choisissez une période où l’équipe a livré.

**Comment s’en servir.** Partez des verdicts et des cycles signalés, et confrontez-les au tableau [Signaux à surveiller](#signaux-a-surveiller). Ouvrez les barres concernées pour voir leurs tickets, puis décidez avec l’équipe s’il s’agit d’un événement ponctuel ou d’un fonctionnement durable. Les questions pour la rétrospective sont un bon point de départ pour cette discussion.

## Bon à savoir {#bon-a-savoir}

- Le débit compte des tickets, pas des points ni des jours : un gros ticket et un petit comptent autant. Des tickets de taille comparable rendent le débit plus parlant.
- Alice analyse au plus les 3 derniers mois : si la période du graphique est plus longue, une note le signale en tête du rapport. Ses chiffres peuvent donc différer des lignes du graphique.
- Les valeurs proposées à l’ouverture du graphique (période, cycle, étape, filtres) viennent des réglages par défaut du produit : voir [2.9 Les réglages du produit — Réglages par défaut](./produit-reglages.md#reglages-par-defaut).
- La carte Débit du tableau de bord et ce graphique ne mesurent pas exactement la même chose : la carte porte sur la période de calcul du produit, le graphique sur sa propre période et son étape. Ne cherchez pas à les faire correspondre.
- En mode Tableau, chaque colonne est une période : le débit, sa répartition selon Grouper par et la moyenne cumulée.

## Voir aussi {#voir-aussi}

[2.5 Les graphiques](./produit-graphiques.md) · [2.5.2 Histogramme de débit](./graphique-histogramme-debit.md) · [2.4 Les tableaux de bord](./produit-tableaux-de-bord.md) — carte Débit · [2.7 La prévision](./produit-prevision.md) · [2.9 Les réglages du produit — Réglages par défaut](./produit-reglages.md#reglages-par-defaut)
