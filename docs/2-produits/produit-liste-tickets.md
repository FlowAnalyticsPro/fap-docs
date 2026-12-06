---
id: produit-liste-tickets
slug: /produit-liste-tickets
title: "2.6 La liste des tickets"
sidebar_label: "2.6 La liste des tickets"
sidebar_position: 6
guide_version: "8.1"
video: SS9se1uXQw0
---

## À quoi sert cet écran

La liste des tickets affiche le détail des tickets du produit, avec leurs dates et leurs temps de flux. Elle sert à comprendre les chiffres : retrouver les tickets les plus longs, les plus anciens ou les plus bloqués.

## Comment y accéder

En-tête du produit › Liste des tickets.

## Ce que vous voyez

- **La barre de recherche et de filtres** : la recherche, les filtres, RÀZ et Appliquer, puis le nombre de tickets affichés sur le total, par exemple « 18/86 Tickets », et les boutons de configuration des colonnes et d’export.
- **Le tableau** : une ligne par ticket. Selon les colonnes choisies, vous y trouvez notamment la clé, le résumé, le type, le statut et l’étape, les dates d’échéance et de résolution, les temps de traversée, de réaction, de cycle et de blocage, le vieillissement et le temps passé dans chaque étape du flux.

<figure>

![La liste des tickets, avec des filtres](/img/fiches/produit-liste-tickets/figure-16.png)

<figcaption>Figure 16 – La liste des tickets, avec des filtres</figcaption>
</figure>

## Ce que vous pouvez faire

- **Rechercher un ticket** par sa clé ou son résumé.
- **Filtrer la liste** : choisissez un champ dans Filtre, par exemple le type, l’étape, le statut, la version ou la feature, puis ses valeurs, et cliquez sur Appliquer. La corbeille d’un filtre le retire ; RÀZ les retire tous.
- **Choisir les colonnes affichées** : cliquez sur la roue dentée. Glissez les champs et les étapes du flux dans la liste des colonnes, mettez-les dans l’ordre voulu, puis cliquez sur Confirmer.
- **Trier** en cliquant sur l’en-tête d’une colonne.
- **Ouvrir le détail d’un ticket** : cliquez sur sa ligne. Le détail rassemble l’essentiel du ticket : ses principaux temps selon son état (temps de flux et efficience, vieillissement, blocage), son parcours dans le flux, étape par étape, avec la date d’entrée, la durée et la répartition, puis sa planification, sa classification et son suivi. Échap ou Fermer referme le détail.
- **Consulter le ticket dans Jira** : cliquez sur l’icône en fin de ligne, ou sur celle du détail du ticket.
- **Exporter la liste** : cliquez sur l’icône de téléchargement, puis choisissez CSV, Microsoft Excel ou JSON.

<figure>

![Le détail d’un ticket](/img/fiches/produit-liste-tickets/figure-17.png)

<figcaption>Figure 17 – Le détail d’un ticket</figcaption>
</figure>

## Bon à savoir

- Les temps sont calculés selon les jours ouvrés réglés pour le produit. Voir [2.9 Les réglages du produit, Jours ouvrés](./produit-reglages.md#jours-ouvres).
- Dans la colonne Date d’échéance, un écart en rouge, par exemple « (+9 j) », signale une échéance dépassée.

## Voir aussi

[2.4 Les tableaux de bord](./produit-tableaux-de-bord.md) · [2.9 Les réglages du produit — Jours ouvrés](./produit-reglages.md#jours-ouvres)
