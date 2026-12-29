---
id: produit-reglages
slug: /produit-reglages
title: "2.9 Les réglages du produit"
sidebar_label: "2.9 Les réglages du produit"
sidebar_position: 9
guide_version: "8.1"
video: gtofnT2BVLg
---

## À quoi sert cet écran

Les réglages définissent comment FAP lit les données du produit et calcule ses indicateurs : la période de calcul, les types de tickets comptés, le flux de travail, le calendrier de l’équipe. Ils permettent aussi de créer des tableaux de bord personnalisés et de fixer des objectifs de performance.

Des réglages justes sont la condition de chiffres fiables : un flux mal découpé ou un calendrier faux faussent tous les temps de flux. Cet écran s’adresse à la personne qui configure et fait vivre le produit dans FAP : Scrum Master, coach agile, Product Owner ou administrateur.

## Comment y accéder

En-tête du produit › Réglages. Les réglages sont présentés en onglets et s’ouvrent sur Informations produit. Dans les onglets qui en ont un, cliquez sur Appliquer pour enregistrer vos changements ; Fermer revient au produit.

<figure>

![Les réglages du produit : l’onglet Informations produit](/img/fiches/produit-reglages/figure-22.png)

<figcaption>Figure 22 – Les réglages du produit : l’onglet Informations produit</figcaption>
</figure>

## Informations produit {#informations-produit}

Cet onglet rappelle le type du produit (projet, tableau Scrum ou Kanban), son nom, sa clé de projet Jira ou sa requête JQL, la date du dernier rafraîchissement, la période de calcul configurée et les dates exactes qu’elle couvre.

**La période de calcul** s’applique à tous les indicateurs du produit. Pour la changer, cliquez sur Modifier la période de calcul et choisissez : 1 mois, 3 mois, 6 mois, 1 année, Complète (tout l’historique), Personnalisée (une date de début et une date de fin) ou À partir de (une date de début). Le calcul des indicateurs est relancé dès que vous confirmez.

Le bouton Modifier les identifiants de chargement sert lorsque les identifiants de connexion à la source de données ont changé.

Conseil : 3 à 6 mois suffisent en général. Une période trop longue mélange des fonctionnements anciens et récents ; une période trop courte donne trop peu de tickets terminés pour des statistiques fiables. Après un changement important (nouvelle équipe, nouveau workflow), partez de la date du changement avec À partir de.

## Types de tickets {#types-de-tickets}

Pour chaque type de ticket du produit, indiquez :

- **Utiliser pour les indicateurs** : le type est pris en compte dans le calcul. Au moins un type doit être coché.
- **Utiliser pour les bugs** : le type représente une anomalie. Il sert au taux d’anomalie et à la dimension Qualité de l’Analyse 360.

La zone Champs personnalisés permet d’indiquer le champ Jira qui porte la classe de service.

Conseil : ne retenez que les types qui représentent le travail livré par l’équipe. Laissez de côté les sous-tâches et les epics : les epics durent beaucoup plus longtemps que les autres tickets et fausseraient les temps de flux.

## Flux d’activité {#flux-dactivite}

FAP ramène les étapes de votre outil à trois catégories :

- **À faire** : les étapes avant le début du travail. Le temps passé ici est le temps de réaction.
- **En cours** : les étapes où le travail est en cours. Le temps passé ici est le temps de cycle.
- **Terminé** : les étapes où le travail est achevé. Un ticket qui y arrive compte dans le débit et dans les temps de flux.

Glissez chaque étape de la zone Étapes sans correspondance vers la bonne catégorie, puis ordonnez les étapes dans l’ordre du flux. Ajouter toutes et Retirer toutes déplacent toutes les étapes d’une catégorie d’un coup. Chaque catégorie doit contenir au moins une étape.

Pour chaque étape en cours, l’interrupteur indique s’il s’agit de **travail actif** (développement, revue de code, test) ou d’**attente** (étapes « prêt pour… », files d’attente, validation externe). Cette distinction sert au calcul de l’efficience. Au moins une étape doit être active.

<figure>

![L’onglet Flux d’activité](/img/fiches/produit-reglages/figure-23.png)

<figcaption>Figure 23 – L’onglet Flux d’activité</figcaption>
</figure>

Conseil : revenez dans cet onglet à chaque changement du workflow dans Jira. Une nouvelle étape arrive dans Étapes sans correspondance tant que vous ne l’avez pas classée. Soyez honnête sur les étapes d’attente : une efficience basse n’est pas une faute de l’équipe, c’est le signe que le travail attend entre deux étapes, souvent la première piste d’amélioration.

## Jours ouvrés {#jours-ouvres}

Les temps de flux sont comptés en jours ouvrés. Par défaut, le produit reprend les jours ouvrés de l’instance. Vous pouvez définir des réglages propres au produit :

- le fuseau horaire ;
- la semaine de travail : horaires du matin et de l’après-midi, et jours travaillés ;
- les jours non ouvrés et les jours fériés : choisissez le pays, la région et le type de jours (fériés seulement, fériés et bancaires, ou tous), désactivez un jour qui ne s’applique pas à l’équipe, ou ajoutez une date propre à l’équipe avec Ajouter une date.

Le bouton Réinitialiser aux paramètres de l’instance annule les réglages propres au produit.

Conseil : réglez un calendrier par produit quand des équipes travaillent dans des pays ou des fuseaux différents, et ajoutez les jours de fermeture de l’équipe. Sans cela, un ticket resté en cours pendant un pont ou une fermeture paraît avoir attendu.

## Réglages par défaut {#reglages-par-defaut}

Cet onglet définit ce que les tableaux de bord et les graphiques affichent à leur ouverture :

- **Tableaux de bord** : l’unité de la prédictibilité Scrum, le cycle du débit et le regroupement de la carte Temps de flux par.
- **Graphiques** : la période, le cycle, la première et la dernière étape prises en compte, et les filtres proposés : types de tickets, features, versions, labels, sprints, composants, priorités, résolutions, Story Points et dates d’échéance.

Conseil : alignez le cycle du débit sur le rythme de l’équipe, par exemple la durée du sprint, pour que les chiffres parlent à tous.

## Tableaux de bord personnalisés {#tableaux-de-bord-personnalises}

Un tableau de bord personnalisé rassemble les cartes de votre choix : indicateurs, graphiques, graphiques personnalisés, prévisions, et selon le produit DORA Metrics d’une vue liée et évaluations.

L’onglet liste les tableaux de bord du produit, avec leur propriétaire et leur niveau d’accès. Détails affiche les cartes de chacun. Vous pouvez les filtrer par niveau d’accès ou par type de carte.

Pour créer un tableau de bord :

1. Cliquez sur Créer un tableau de bord, puis donnez-lui un nom et, si besoin, une description.
2. Choisissez son niveau d’accès : Privé (vous seul pouvez le voir et le modifier), Partagé - lecture seule ou Partagé - modifiable.
3. Glissez-déposez des cartes depuis la bibliothèque. Ajustez la taille de chaque carte, en lignes et en colonnes.
4. Cliquez sur Enregistrer.

<figure>

![La création d’un tableau de bord personnalisé](/img/fiches/produit-reglages/figure-24.png)

<figcaption>Figure 24 – La création d’un tableau de bord personnalisé</figcaption>
</figure>

Vous pouvez aussi afficher, modifier, dupliquer ou supprimer un tableau de bord. Le tableau de bord par défaut ne peut pas être modifié, mais il peut être dupliqué : c’est un bon point de départ. Un tableau de bord personnalisé se choisit ensuite dans le tableau de bord du produit (voir [2.4 Les tableaux de bord](./produit-tableaux-de-bord.md)).

Conseil : construisez un tableau de bord par usage plutôt qu’un tableau de bord qui montre tout. Par exemple, un tableau « Revue de sprint » avec le débit, le suivi du débit, le vieillissement et la prévision, partagé en lecture seule avec les parties prenantes.

## Objectifs de performance {#objectifs-de-performance}

Fixez une valeur maximale ou minimale pour chaque indicateur :

- maximum, en jours : temps de traversée, temps de réaction, temps de cycle et vieillissement ;
- minimum : efficience et prédictibilité Scrum, en pourcentage ; débit, en tickets par période ;
- maximum, en pourcentage : taux d’anomalie.

À côté de chaque valeur, FAP affiche les trois plages qui en découlent : vert, orange et rouge. Les cartes du tableau de bord se comparent ensuite à ces objectifs.

<figure>

![L’onglet Objectifs de performance](/img/fiches/produit-reglages/figure-25.png)

<figcaption>Figure 25 – L’onglet Objectifs de performance</figcaption>
</figure>

Conseil : partez des chiffres actuels du produit plutôt que d’un idéal. Un objectif de temps de cycle proche du 85e centile actuel, puis resserré au fil des améliorations, motive davantage qu’une cible hors d’atteinte. Fixez les objectifs avec l’équipe : ce sont des repères pour la discussion, pas des quotas.

## Journal {#journal}

Le journal liste les messages enregistrés pour le produit, par exemple lors d’une mise à jour des données : niveau, élément concerné, raison, date, et date de correction lorsque le problème est résolu. Filtrez par niveau, élément ou raison, et cliquez sur l’icône d’un message pour en lire le détail.

En cas de problème, c’est le premier endroit à vérifier. Si l’en-tête du produit affiche « Échec de mise à jour », le détail du message en donne la cause, par exemple des identifiants invalides pour la source de données.

## Quand revenir aux réglages

- **Le workflow a changé dans Jira** : classez les nouvelles étapes dans Flux d’activité.
- **L’équipe change de rythme ou de fonctionnement** : ajustez la période de calcul pour ne garder que le nouveau fonctionnement.
- **Un pont, une fermeture, un nouveau pays** : mettez à jour les jours ouvrés.
- **Une revue ou un point avec les parties prenantes à préparer** : créez un tableau de bord personnalisé.
- **Les données ne se mettent plus à jour** : consultez le journal.

## Bon à savoir

- Une modification de la période de calcul relance le calcul dès que vous confirmez. Une modification des types de tickets, du flux d’activité ou des jours ouvrés est recalculée à la fermeture des réglages.
- Si vous quittez un onglet sans appliquer vos changements, FAP vous demande de confirmer.
- Pour créer un graphique personnalisé, ouvrez Graphiques › + Nouveau : voir [2.5.18 Graphiques personnalisés](./graphiques-personnalises.md).

## Voir aussi

[2.3 La première configuration](./premiere-configuration.md) · [2.4 Les tableaux de bord](./produit-tableaux-de-bord.md) · [2.5 Les graphiques](./produit-graphiques.md) · [2.5.18 Graphiques personnalisés](./graphiques-personnalises.md) · Partie 8 — Administration, Jours ouvrés et horaires
