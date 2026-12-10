---
id: graphique-histogramme-debit
slug: /graphique-histogramme-debit
title: "2.5.2 Histogramme de débit"
sidebar_label: "2.5.2 Histogramme de débit"
sidebar_position: 5.02
guide_version: "8.1"
video: BPN8e6sEbZ4
---

## À quoi sert ce graphique {#a-quoi-sert-ce-graphique}

L’Histogramme de débit montre la répartition du débit : combien de cycles (semaines, quinzaines, mois…) l’équipe a terminé 0, 1, 2, 3… tickets. Là où le [Suivi du débit](./graphique-suivi-debit.md) déroule le débit dans le temps, l’histogramme le regroupe pour en montrer la forme. Il répond à deux questions : quel débit est habituel, et sur quel débit peut-on s’engager sans trop de risque ?

C’est le graphique à ouvrir avant de s’engager sur un nombre de tickets par cycle, et pour juger de la fiabilité d’une prévision : plus la distribution est resserrée, plus la prévision est précise.

## Pour qui {#pour-qui}

- **Product Owner, responsable de livraison** : savoir sur quel nombre de tickets par cycle s’engager, avec un niveau de confiance plutôt qu’une moyenne.
- **Scrum Master, coach agile** : lire la forme de la distribution, repérer les cycles à zéro et les livraisons par lots, et en parler en rétrospective.
- **Manager** : comparer la régularité de la livraison avant et après un changement.

## Comment y accéder {#comment-y-acceder}

En-tête du produit › Graphiques › Histogramme de débit.

## Ce que vous voyez {#ce-que-vous-voyez}

<figure>

![L’Histogramme de débit, cycle hebdomadaire, avec le détail d’une barre et de la courbe Cumul en %](/img/fiches/graphique-histogramme-debit/figure-30.png)

<figcaption>Figure 30 – L’Histogramme de débit, cycle hebdomadaire</figcaption>
</figure>

| Élément | Ce qu’il montre |
| --- | --- |
| Les barres Fréquence | Une barre par valeur de débit, en tickets terminés par cycle (axe horizontal) : sa hauteur est le nombre de cycles qui ont eu ce débit (axe vertical). |
| La courbe Cumul en % | Pour chaque valeur de débit, la part des cycles qui ont livré au plus ce nombre de tickets (axe de droite). |
| Les lignes 25 %, 50 %, 75 %, 85 % et 98 % | Les centiles du débit, avec leur valeur en tickets : 85 % des cycles ont livré au plus la valeur de la ligne 85 %. |
| Les lignes LCL et UCL | Les limites de contrôle, basse et haute : la plage dans laquelle le débit varie normalement. |
| Les lignes LNPL et UNPL | Les limites naturelles du processus, basse et haute. Un débit au-delà mérite qu’on en cherche la cause. |
| La légende | Chaque élément du graphique, avec sa valeur en tickets pour les lignes. |
| La barre de navigation | Au-dessus du graphique, un aperçu de toutes les valeurs de débit. |
| Sélection multiple | Au-dessus du graphique, l’interrupteur qui permet de lister les tickets de plusieurs barres à la fois. |
| Le type de distribution | Sous le graphique, la forme de la distribution du débit, qui indique si sa variabilité est maîtrisée. |
| Le panneau Filtres | À gauche : Période, Cycle, Débit par, Étape ou Statut, puis les filtres des tickets. La flèche ‹ replie le panneau. |

## Ce que vous pouvez faire {#ce-que-vous-pouvez-faire}

Les actions communes à tous les graphiques (filtrer, afficher le tableau, demander une analyse à Alice) sont décrites dans [2.5 Les graphiques](./produit-graphiques.md). La liste des tickets et la fiche détaillée d’un ticket fonctionnent comme pour le [Suivi du débit](./graphique-suivi-debit.md#ce-que-vous-pouvez-faire). Propres à ce graphique :

- **Choisir la période** : une période prédéfinie, Tout, ou Définir… pour choisir les dates.
- **Choisir le cycle**, c’est-à-dire la durée sur laquelle le débit est compté : Quotidien, Hebdomadaire, Toutes les 2 semaines, Toutes les 3 semaines, Mensuel ou Annuel.
- **Choisir ce qui compte comme terminé** avec Débit par :
  - **Étape** : un ticket compte quand il atteint l’étape choisie dans la liste Étape ;
  - **Statut** : un ticket compte quand il atteint la catégorie choisie dans la liste Statut : À faire, En cours ou Terminé.
- **Filtrer les tickets** : type, priorité, résolution, feature, version, classe de service, label et story points, puis Appliquer. RÀZ filtres revient aux valeurs par défaut.
- **Lire le détail d’une barre** : survolez-la pour voir combien de cycles ont eu ce débit. Survolez la courbe pour lire la part des cycles qui ont livré au plus ce débit.
- **Lister les tickets d’une barre** : cliquez dessus. La liste s’ouvre à droite avec les tickets terminés pendant ces cycles. Vous pouvez y rechercher un ticket, filtrer par type, trier les colonnes, choisir les colonnes affichées et détacher la liste dans une fenêtre.
- **Voir le détail d’un ticket** : cliquez sur un ticket de la liste. Sa fiche détaillée donne ses temps, son efficience et son parcours étape par étape ; le bouton Ouvrir le ticket dans Jira l’ouvre dans Jira.
- **Lister les tickets de plusieurs barres** : activez Sélection multiple, puis Maj + clic sur d’autres barres. La liste indique le nombre de colonnes sélectionnées et regroupe les tickets par barre.
- **Comprendre le type de distribution** : cliquez sur le ⓘ à côté. Une fenêtre en explique les impacts et les actions recommandées.
- **Exporter le graphique** : le bouton … l’exporte en image (Image) ou en données (Data), ou l’imprime (Imprimer) ; l’icône voisine l’affiche en plein écran.

<figure>

![Les tickets de trois barres sélectionnées](/img/fiches/graphique-histogramme-debit/figure-31.png)

<figcaption>Figure 31 – Les tickets de trois barres sélectionnées</figcaption>
</figure>

<figure>

![La fiche détaillée d’un ticket, ouverte depuis la liste d’une barre](/img/fiches/graphique-histogramme-debit/figure-32.png)

<figcaption>Figure 32 – La fiche détaillée d’un ticket</figcaption>
</figure>

## Comment le lire {#comment-le-lire}

Lisez l’histogramme en quatre temps :

1. **Le sommet** : la barre la plus haute donne le débit le plus fréquent, la ligne 50 % le débit médian.
2. **L’étalement** : plus les barres sont regroupées, plus le rythme est prévisible. Un écart large entre les lignes 25 % et 85 % signale une livraison irrégulière.
3. **Le côté gauche** : les barres à 0 ou 1 ticket sont des cycles où presque rien n’a été terminé. Sont-elles rares ou fréquentes ?
4. **Le côté droit** : des barres isolées loin à droite, au-delà de UNPL ou de UCL, sont des pics de livraison. Ouvrez leurs tickets avant d’en tenir compte.

La courbe Cumul en % donne la confiance associée à chaque débit. Pour s’engager, partez du bas de la distribution plutôt que du sommet : le débit de la ligne 25 % a été atteint ou dépassé dans environ trois cycles sur quatre.

## Cas d’usage {#cas-dusage}

| Situation | Ce que montre le graphique | Ce qu’on en conclut |
| --- | --- | --- |
| Le Product Owner doit annoncer combien de tickets l’équipe peut terminer par sprint de 2 semaines. | En cycle Toutes les 2 semaines : un sommet à 8 tickets, une ligne 25 % à 6 et une ligne 85 % à 11. | S’engager sur 6, viser 8, et confirmer une date avec [la prévision](./produit-prevision.md). |
| L’équipe se dit « régulière », mais les parties prenantes ne voient rien arriver certaines semaines. | Une barre haute à 0 ticket, à côté d’un groupe de barres entre 5 et 9. | La livraison se fait par lots : chercher ce qui retient la fin du travail, par exemple une recette ou une mise en production groupée. |
| Une prévision donne une fourchette de dates très large. | Des barres étalées de 0 à 15 tickets, sans sommet net. | La variabilité du débit élargit la prévision : réduire la taille des tickets et le travail en cours avant de chercher plus de précision. |
| Une barre isolée tout à droite tire les centiles vers le haut. | Une barre à 19 tickets, au-delà de UNPL. | Cliquer dessus pour voir ses tickets : une fermeture en masse ne reflète pas le rythme réel. |

## Signaux à surveiller {#signaux-a-surveiller}

| Signal | Ce qu’il peut indiquer |
| --- | --- |
| Une barre haute à 0 ticket | Une livraison par lots, des interruptions (congés, gel des livraisons), ou des tickets qui n’atteignent pas l’étape choisie. |
| Des barres très étalées, sans sommet net | Des tickets de tailles très différentes, trop de travail en cours, des priorités qui changent souvent. |
| Deux sommets séparés | Deux façons de travailler mêlées : deux types de travail, deux équipes, ou un changement en cours de période. |
| Des barres isolées au-delà de UNPL ou de UCL | Un événement exceptionnel : fermeture en masse, nettoyage du backlog, régularisation de tickets anciens. |
| Un sommet qui se déplace vers la gauche d’une période à l’autre | Une baisse durable de la capacité, plus de travail invisible, ou des tickets plus gros. |
| Une distribution soudain beaucoup plus resserrée ou décalée vers la droite | Des tickets découpés plus finement, ou un changement de workflow : vérifiez les réglages avant de conclure. |

## L’analyse d’Alice {#lanalyse-dalice}

Sur ce graphique, Alice produit un rapport en plusieurs parties :

- **Synthèse** : le débit observé et le point principal à retenir.
- **Forme de la distribution** : son type, le nombre de cycles, les groupes de valeurs (clusters) et les ruptures entre eux.
- **Zones** : la répartition des cycles entre zone basse, centrale et haute, et la zone dominante.
- **Planification** : un verdict, la capacité engageable, la capacité plafond, le ratio de dispersion, la base d’engagement recommandée et les valeurs à éviter.
- **Risques identifiés**, **Recommandations** classées par priorité, **Questions de rétrospective** et **Limites de l’analyse**.

Le rapport se télécharge en HTML ou en PDF.

<figure>

![L’analyse d’Alice de l’Histogramme de débit](/img/fiches/graphique-histogramme-debit/figure-33.png)

<figcaption>Figure 33 – L’analyse d’Alice de l’Histogramme de débit</figcaption>
</figure>

**Exemple.** Le graphique de la figure 30 porte sur toute l’année, mais Alice limite son analyse aux 3 derniers mois, soit 14 cycles hebdomadaires, et aucun ticket n’y est terminé. Elle décrit une distribution éparse, concentrée sur un seul groupe à 0 ticket, juge la planification peu fiable et donne une base d’engagement nulle. Elle y voit deux risques, un arrêt du flux de livraison ou un décalage entre le travail réel et le statut terminé, et l’impossibilité de s’engager. Elle recommande de vérifier le workflow et la définition de l’étape de fin, puis de rechercher les blocages du travail en cours. Pour une analyse du rythme habituel, choisissez une période où l’équipe a livré.

**Comment s’en servir.** Partez du verdict de planification et de la base d’engagement recommandée, puis confrontez la forme et les zones au tableau [Signaux à surveiller](#signaux-a-surveiller). Ouvrez les barres concernées pour voir leurs tickets, et décidez avec l’équipe s’il s’agit d’un événement ponctuel ou d’un fonctionnement durable. Les questions de rétrospective sont un bon point de départ pour cette discussion.

## Bon à savoir {#bon-a-savoir}

- L’histogramme perd l’ordre des cycles : il dit combien de fois un débit a été atteint, pas quand. Pour voir une tendance ou dater un pic, ouvrez le [Suivi du débit](./graphique-suivi-debit.md).
- Le débit compte des tickets, pas des points ni des jours : un gros ticket et un petit comptent autant.
- Le cycle en cours est souvent incomplet : il peut gonfler les barres de gauche.
- Une période longue donne une distribution plus stable, mais mêle l’ancien et le nouveau fonctionnement de l’équipe. Après un changement, préférez une période récente.
- Alice analyse au plus les 3 derniers mois : si la période du graphique est plus longue, une note le signale en tête du rapport. Ses chiffres peuvent donc différer des lignes du graphique.
- Les valeurs proposées à l’ouverture du graphique (période, cycle, étape, filtres) viennent des réglages par défaut du produit : voir [2.9 Les réglages du produit — Réglages par défaut](./produit-reglages.md#reglages-par-defaut).
- En mode Tableau, chaque colonne est une valeur de débit, avec sa fréquence et son cumul en %.

## Voir aussi {#voir-aussi}

[2.5 Les graphiques](./produit-graphiques.md) · [2.5.1 Suivi du débit](./graphique-suivi-debit.md) · [2.5.3 Histogramme du temps de flux](./graphique-histogramme-temps-flux.md) · [2.7 La prévision](./produit-prevision.md) · [2.9 Les réglages du produit — Réglages par défaut](./produit-reglages.md#reglages-par-defaut)
