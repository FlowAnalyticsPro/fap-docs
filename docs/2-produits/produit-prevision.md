---
id: produit-prevision
slug: /produit-prevision
title: "2.7 La prévision"
sidebar_label: "2.7 La prévision"
sidebar_position: 7
guide_version: "8.1"
video: RlrxqXnki5o
---

## À quoi sert cet écran

La prévision répond à deux questions, à partir du débit passé de l’équipe :

- **Combien** de tickets aurons-nous terminés à une date donnée ?
- **Quand** aurons-nous terminé un nombre donné de tickets ?

FAP utilise une simulation de Monte Carlo : il rejoue des milliers de fois le rythme réel de l’équipe et en déduit des probabilités. Au lieu d’un chiffre unique, vous obtenez un résultat assorti d’un niveau de confiance, sans avoir à estimer chaque ticket. C’est l’outil du Product Owner, du Scrum Master ou du responsable de livraison qui doit s’engager sur un périmètre ou sur une date.

## Comment y accéder

En-tête du produit › Prévision.

## Ce que vous voyez

- **Deux onglets** : Monte Carlo - Combien et Monte Carlo - Quand.
- **Les données d’entrée**, à gauche : les filtres des tickets pris en compte et la période analysée, c’est-à-dire l’historique de débit utilisé pour la simulation. Sa date de fin est indiquée sous le champ.
- **La simulation** : l’horizon de la prévision. Pour Combien, une date de début et une date de fin ; pour Quand, une date de début et le nombre de tickets à terminer.
- **Le graphique** : la probabilité de terminer chaque nombre de tickets (Combien) ou de terminer à chaque date (Quand). Les barres sont colorées selon le niveau de confiance atteint.
- **La légende**, sous le graphique : le résultat pour quatre niveaux de confiance, 95 %, 85 %, 75 % et 50 %.

<figure>

![La prévision Combien](/img/fiches/produit-prevision/figure-18.png)

<figcaption>Figure 18 – La prévision Combien</figcaption>
</figure>

## Ce que vous pouvez faire

- **Choisir la question** : cliquez sur Monte Carlo - Combien ou sur Monte Carlo - Quand.
- **Choisir la période analysée** : le mois dernier, les 3 derniers mois ou les 6 derniers mois. Prenez une période récente et représentative du fonctionnement actuel de l’équipe.
- **Filtrer les tickets pris en compte** : version, feature, composant, label, sprint, type de tickets.
- **Régler la simulation** :
  - pour Combien, FAP propose la date du jour et la date un mois plus tard ; modifiez-les si besoin. La date de fin ne peut pas aller au-delà de la durée de la période analysée : avec les 3 derniers mois, la prévision porte au plus sur 3 mois ;
  - pour Quand, FAP propose la date du jour et le nombre de tickets à faire et en cours ; modifiez-les si besoin.

  Cliquez ensuite sur Appliquer. RÀZ filtres revient aux valeurs par défaut.
- **Lire une probabilité précise** : survolez une barre, par exemple « Probabilité de 46,68 % pour finir 84 tickets ».
- **Exporter le graphique** : le menu « … » propose Image (PNG, JPG, SVG, PDF), Data (JSON, CSV, XLSX, HTML, PDF) et Imprimer. L’icône d’agrandissement affiche le graphique en plein écran.

<figure>

![La prévision Quand](/img/fiches/produit-prevision/figure-19.png)

<figcaption>Figure 19 – La prévision Quand</figcaption>
</figure>

## Comment le lire

Chaque résultat est donné avec quatre niveaux de confiance : 50 %, 75 %, 85 % et 95 %.

- Pour Combien, le nombre à 85 % signifie : dans 85 % des simulations, au moins ce nombre de tickets est terminé. La légende l’indique par « (au moins) ».
- Pour Quand, la date à 85 % signifie : dans 85 % des simulations, le travail est terminé à cette date ou avant. La légende l’indique par « (au plus tard) ».

Pour un engagement, retenez 85 % ou 95 %. Le niveau 50 % revient à une chance sur deux.

Plus la confiance demandée est élevée, plus le résultat est prudent : moins de tickets pour Combien, une date plus tardive pour Quand. L’écart entre 50 % et 95 % mesure l’incertitude : plus il est large, moins le rythme de l’équipe est régulier.

Exemple : sur la figure 18, l’équipe a 85 % de chances de terminer au moins 60 tickets d’ici le 2 mars, mais une chance sur deux seulement d’en terminer 82. Sur la figure 19, pour les 39 tickets restants, le 25 janvier est une date sûre à 95 %, le 4 janvier un pari à 50 %.

### Quelques cas d’usage

| Situation | Ce que vous faites | Ce que vous en concluez |
| --- | --- | --- |
| Une livraison à date fixe | Combien, avec la date de livraison comme date de fin | Le nombre de tickets à 85 % donne un périmètre réaliste : priorisez le backlog en conséquence. |
| Une version à terminer | Quand, filtré sur la version, avec le nombre de tickets qu’il lui reste | La date à 85 % ou 95 % est celle à annoncer. |
| Le suivi d’un engagement | La même prévision, relancée chaque semaine | Une date qui recule signale du travail ajouté ou un débit en baisse : à discuter tôt avec les parties prenantes. |

## Bon à savoir

- La simulation suppose que l’équipe continue au même rythme. Si son organisation change, la prévision perd sa valeur.
- La simulation compte des tickets, pas leur taille : elle est d’autant plus fiable que les tickets à venir ressemblent à ceux de la période analysée.
- Le travail ajouté en cours de route, nouveaux tickets ou anomalies, n’est pas compté dans le nombre à terminer : gardez une marge.
- Si aucun ticket n’a été terminé sur la période analysée, la simulation ne peut pas être calculée : un message l’indique. Avec moins de 20 tickets à analyser, un avertissement apparaît.
- Les jours de la simulation sont des jours ouvrés, selon les jours ouvrés réglés pour le produit : « Total des tickets terminés en 62 jours » compte 62 jours ouvrés. Voir [2.9 Les réglages du produit, Jours ouvrés](./produit-reglages.md#jours-ouvres).
- La simulation repose sur des tirages aléatoires : deux calculs successifs peuvent différer légèrement, par exemple d’un jour.
- Le sélecteur Vue du tableau de bord n’a aucun effet sur la prévision : utilisez ses propres filtres.

## Voir aussi

[2.4 Les tableaux de bord](./produit-tableaux-de-bord.md) — carte Prévision · [2.5.1 Suivi du débit](./graphique-suivi-debit.md) · [2.8 L’Analyse 360](./produit-analyse-360.md) · [9.1 Présentation du serveur MCP](../9-serveur-mcp/serveur-mcp.md)
