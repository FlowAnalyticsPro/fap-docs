---
id: graphique-histogramme-temps-flux
slug: /graphique-histogramme-temps-flux
title: "2.5.3 Histogramme du temps de flux"
sidebar_label: "2.5.3 Histogramme du temps de flux"
sidebar_position: 5.03
guide_version: "8.1"
---

## À quoi sert ce graphique {#a-quoi-sert-ce-graphique}

L’Histogramme du temps de flux montre la répartition des temps de flux des tickets terminés : combien de tickets ont mis 1, 2, 3… jours ouvrés à traverser le flux. Il répond à deux questions : combien de temps met habituellement un ticket, et quel délai peut-on annoncer pour un ticket sans trop de risque ?

C’est le graphique à ouvrir pour s’engager sur un délai avec un niveau de confiance plutôt qu’une moyenne, par exemple « 85 % des tickets sont terminés en 12 jours ou moins », et pour repérer les tickets qui ont mis beaucoup plus de temps que les autres.

## Pour qui {#pour-qui}

- **Product Owner, responsable de livraison** : annoncer un délai à une demande, avec la probabilité de le tenir.
- **Scrum Master, coach agile** : lire la forme de la distribution, repérer les tickets anormalement longs et en parler en rétrospective.
- **Manager** : comparer les délais avant et après un changement d’organisation ou de pratique.

## Comment y accéder {#comment-y-acceder}

En-tête du produit › Graphiques › Histogramme du temps de flux.

## Ce que vous voyez {#ce-que-vous-voyez}

| Élément | Ce qu’il montre |
| --- | --- |
| Les barres Fréquence | Une barre par temps de flux, en jours ouvrés (axe horizontal) : sa hauteur est le nombre de tickets terminés avec ce temps (axe vertical). |
| La courbe Cumul en % | Pour chaque temps de flux, la part des tickets terminés en ce temps ou moins (axe de droite). |
| Les lignes de centiles | Les centiles du temps de flux, avec leur valeur en jours : 85 % des tickets ont été terminés en au plus la valeur de la ligne 85 %. |
| Les lignes LCL et UCL | Les limites de contrôle, basse et haute : la plage dans laquelle le temps de flux varie normalement. |
| Les lignes LNPL et UNPL | Les limites naturelles du processus, basse et haute. Un ticket au-delà mérite qu’on en cherche la cause. |
| La légende | Chaque élément du graphique, avec sa valeur en jours pour les lignes. |
| La barre de navigation | Au-dessus du graphique, un aperçu de tous les temps de flux. |
| Sélection multiple | Au-dessus du graphique, l’interrupteur qui permet de lister les tickets de plusieurs barres à la fois. |
| Le type de distribution | Sous le graphique, la forme de la distribution du temps de flux, qui indique si sa variabilité est maîtrisée. |
| Le panneau Filtres | À gauche : la période, le temps de flux mesuré, puis les filtres des tickets. La flèche ‹ replie le panneau. |

## Ce que vous pouvez faire {#ce-que-vous-pouvez-faire}

Les actions communes à tous les graphiques (filtrer, afficher le tableau, demander une analyse à Alice) sont décrites dans [2.5 Les graphiques](./produit-graphiques.md). La liste des tickets et la fiche détaillée d’un ticket fonctionnent comme pour le [Suivi du débit](./graphique-suivi-debit.md#ce-que-vous-pouvez-faire). Propres à ce graphique :

- **Choisir la période** : une période prédéfinie, Tout, ou Définir… pour choisir les dates.
- **Choisir le temps de flux mesuré** : le temps de traversée, du début à la fin du flux, le temps de réaction, passé dans les étapes à faire, ou le temps de cycle, passé dans les étapes en cours.
- **Filtrer les tickets** : type, priorité, résolution, feature, version, classe de service, label et story points, puis Appliquer. RÀZ filtres revient aux valeurs par défaut.
- **Lire le détail d’une barre** : survolez-la pour voir combien de tickets ont eu ce temps de flux. Survolez la courbe pour lire la part des tickets terminés en ce temps ou moins.
- **Lister les tickets d’une barre** : cliquez dessus. La liste s’ouvre à droite avec les tickets qui ont eu ce temps de flux. Vous pouvez y rechercher un ticket, filtrer par type, trier les colonnes, choisir les colonnes affichées et détacher la liste dans une fenêtre.
- **Voir le détail d’un ticket** : cliquez sur un ticket de la liste. Sa fiche détaillée donne ses temps, son efficience et son parcours étape par étape ; le bouton Ouvrir le ticket dans Jira l’ouvre dans Jira.
- **Lister les tickets de plusieurs barres** : activez Sélection multiple, puis Maj + clic sur d’autres barres. La liste regroupe les tickets par barre.
- **Comprendre le type de distribution** : cliquez sur le ⓘ à côté. Une fenêtre en explique les impacts et les actions recommandées.
- **Exporter le graphique** : le bouton … l’exporte en image (Image) ou en données (Data), ou l’imprime (Imprimer) ; l’icône voisine l’affiche en plein écran.

## Comment le lire {#comment-le-lire}

Lisez l’histogramme en quatre temps :

1. **Le sommet** : la barre la plus haute donne le temps de flux le plus fréquent, la ligne 50 % le temps médian : la moitié des tickets a été terminée en ce temps ou moins.
2. **L’étalement** : plus les barres sont regroupées à gauche, plus les délais sont courts et prévisibles. Un grand écart entre les lignes 50 % et 85 % signale des délais difficiles à annoncer.
3. **La traîne à droite** : un temps de flux ne descend jamais sous zéro, mais peut s’allonger beaucoup. Les barres isolées loin à droite, au-delà de UNPL ou de UCL, sont des tickets qui ont attendu, été bloqués ou été oubliés. Ouvrez-les.
4. **Le côté gauche** : beaucoup de tickets à 0 ou 1 jour peuvent être de vrais petits tickets, ou des tickets passés d’un coup à l’état terminé sans traverser le flux.

Pour annoncer un délai, partez d’une ligne haute plutôt que du sommet : la ligne 85 % donne un délai tenu par environ 85 % des tickets. La moyenne, tirée par la traîne, est un mauvais engagement.

## Cas d’usage {#cas-dusage}

| Situation | Ce que montre le graphique | Ce qu’on en conclut |
| --- | --- | --- |
| Un client demande sous quel délai sa demande sera traitée une fois commencée. | Un sommet à 4 jours, une ligne 50 % à 5 jours et une ligne 85 % à 11 jours. | Annoncer 11 jours avec 85 % de confiance, plutôt que la moyenne. |
| Les délais annoncés ne sont jamais tenus. | Un sommet resserré à gauche, mais une longue traîne jusqu’à 40 jours. | Le délai habituel est bon, ce sont quelques tickets qui dérapent : ouvrir les barres de la traîne et chercher ce qui les a retenus. |
| L’équipe veut savoir si le découpage des tickets a porté ses fruits. | Sur les 3 derniers mois, une ligne 85 % passée de 15 à 9 jours par rapport à la période précédente. | Le changement raccourcit les délais : le confirmer sur une période plus longue avant de revoir les engagements. |
| Beaucoup de tickets semblent terminés en 0 jour. | Une barre très haute à 0 jour, à côté d’une distribution normale. | Ces tickets ne traversent pas le flux : vérifier les réglages du flux et la façon dont l’équipe met à jour les tickets. |

## Signaux à surveiller {#signaux-a-surveiller}

| Signal | Ce qu’il peut indiquer |
| --- | --- |
| Une longue traîne à droite | Des tickets bloqués, des dépendances externes, du travail commencé puis abandonné, ou trop de travail en cours. |
| Un grand écart entre les lignes 50 % et 85 % | Des tickets de tailles très différentes, ou un temps d’attente imprévisible entre les étapes. |
| Deux sommets séparés | Deux sortes de travail mêlées : deux types de tickets, deux équipes, ou un chemin rapide et un chemin lent dans le flux. |
| Des tickets isolés au-delà de UNPL ou de UCL | Un événement exceptionnel : blocage, ticket oublié, régularisation de tickets anciens. |
| Une barre très haute à 0 ou 1 jour | Des tickets fermés sans traverser le flux, ou des étapes non suivies. |
| Une distribution qui se décale vers la droite d’une période à l’autre | Des tickets plus gros, plus d’attente, ou une capacité en baisse. |

## L’analyse d’Alice {#lanalyse-dalice}

Sur ce graphique, Alice produit un rapport en plusieurs parties : une synthèse, la forme de la distribution des temps de flux, des repères pour annoncer un délai, les risques identifiés, des recommandations classées par priorité et les limites de l’analyse.

Le rapport se télécharge en HTML ou en PDF.

**Comment s’en servir.** Partez de la synthèse et des délais qu’Alice propose d’annoncer, puis confrontez la forme de la distribution au tableau [Signaux à surveiller](#signaux-a-surveiller). Ouvrez les barres de la traîne pour voir leurs tickets, et décidez avec l’équipe s’il s’agit de cas isolés ou d’un fonctionnement durable.

## Bon à savoir {#bon-a-savoir}

- L’histogramme perd l’ordre dans le temps : il dit combien de tickets ont eu un temps de flux, pas quand ils ont été terminés. Pour voir une tendance ou dater un ticket long, ouvrez le Nuage de points du temps de flux ou l’Évolution du temps de flux.
- Seuls les tickets terminés sont comptés. Un ticket en cours depuis longtemps n’apparaît pas encore : suivez-le avec le Vieillissement.
- Les temps de flux sont comptés en jours ouvrés, selon le calendrier du produit : voir [2.9 Les réglages du produit](./produit-reglages.md).
- Une période longue donne une distribution plus stable, mais mêle l’ancien et le nouveau fonctionnement de l’équipe. Après un changement, préférez une période récente.
- Alice analyse au plus les 3 derniers mois : si la période du graphique est plus longue, une note le signale en tête du rapport. Ses chiffres peuvent donc différer des lignes du graphique.
- Les valeurs proposées à l’ouverture du graphique (période, filtres) viennent des réglages par défaut du produit : voir [2.9 Les réglages du produit — Réglages par défaut](./produit-reglages.md#reglages-par-defaut).
- En mode Tableau, chaque colonne est un temps de flux, avec sa fréquence et son cumul en %.

## Voir aussi {#voir-aussi}

[2.5 Les graphiques](./produit-graphiques.md) · [2.5.2 Histogramme de débit](./graphique-histogramme-debit.md) · [2.4 Les tableaux de bord](./produit-tableaux-de-bord.md) — carte Temps du flux · [2.6 La liste des tickets](./produit-liste-tickets.md) · [2.9 Les réglages du produit — Réglages par défaut](./produit-reglages.md#reglages-par-defaut)
