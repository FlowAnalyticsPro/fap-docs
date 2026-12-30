---
id: graphiques-personnalises
slug: /graphiques-personnalises
title: "2.5.18 Graphiques personnalisés"
sidebar_label: "2.5.18 Graphiques personnalisés"
sidebar_position: 5.18
guide_version: "8.1"
video: Q3jbyHm1BBk
---

## À quoi sert cet écran {#a-quoi-sert-cet-ecran}

Un graphique personnalisé répond à une question que les graphiques fournis par FAP ne posent pas. Vous choisissez un champ de vos tickets, un calcul et un type de graphique ; FAP dessine le résultat et le garde dans la liste des graphiques du produit.

**Quand utiliser un graphique de FAP ?** Pour tout ce qui touche au flux : débit, temps de flux, vieillissement, sprints, échéances. Ces graphiques font des calculs et tracent des repères, comme les percentiles, qu’un graphique personnalisé ne propose pas. Parcourez d’abord [2.5 Les graphiques](./produit-graphiques.md).

**Quand créer le vôtre ?** Pour compter ou comparer vos tickets selon un champ de votre outil, ou pour croiser deux champs : les tickets par étape et par priorité, par exemple.

## Comment y accéder {#comment-y-acceder}

En-tête du produit › Graphiques › + Nouveau. Le bouton se trouve à droite, au-dessus de la liste Graphiques personnalisés.

<figure>

![L’écran Graphiques : à gauche, les graphiques fournis par FAP ; à droite, les graphiques personnalisés et le bouton + Nouveau](/img/fiches/graphiques-personnalises/figure-106.png)

<figcaption>Figure 106 – Les graphiques personnalisés, à droite de la liste, et le bouton + Nouveau</figcaption>
</figure>

## Ce que vous voyez {#ce-que-vous-voyez}

- **À gauche, le formulaire**, en quatre étapes : Données, Type de graphique, Options d’affichage et Nom.
- **À droite, l’aperçu.** Il apparaît dès que vous avez choisi « Graphique par », le calcul et un type, puis change à chaque réglage. En dessous, FAP rappelle les filtres appliqués, la période et le nombre de tickets trouvés.
- **En bas, l’état du graphique.** Tant qu’il est incomplet, FAP écrit ce qui manque (« Il manque : … ») et le bouton Enregistrer reste grisé. Une fois tout rempli, le message devient « Prêt à enregistrer ».

<figure>

![Le formulaire Nouveau graphique : les champs Status et Priority sont choisis, la liste des opérations de calcul est ouverte](/img/fiches/graphiques-personnalises/figure-107.png)

<figcaption>Figure 107 – Le formulaire de création, avec les opérations de calcul</figcaption>
</figure>

## Créer un graphique {#creer-un-graphique}

**1. Choisissez les données**

- **Graphique par** : le champ dont chaque valeur devient une colonne, une barre ou une part. La liste contient les champs de vos tickets, avec leur nom dans votre outil : Status, Priority, Sprint… Elle est longue : tapez les premières lettres pour la réduire.
- **Grouper par** (facultatif) : un second champ, qui découpe chaque colonne selon ses valeurs, avec une couleur par valeur.
- **Calcul** : l’opération, puis ce sur quoi elle porte. Les opérations sont Compter, Somme, Moyenne, Médiane et P85 (la valeur sous laquelle se trouvent 85 % des tickets). Compter porte sur les tickets ou sur les projets.

**2. Choisissez le type de graphique**

Les types qui conviennent le mieux portent l’étiquette Conseillé. Voir [Choisir le type](#choisir-le-type).

**3. Réglez l’affichage**

| Option | Valeur proposée | Remarque |
| --- | --- | --- |
| Tri | Automatique | Autres choix : l’ordre du champ, les valeurs décroissantes ou les valeurs croissantes. Grisé pour les courbes et les aires empilées. |
| Catégories affichées | 8 premières + Autres | Grisé lorsque les valeurs du champ ont un ordre, comme les étapes : les regrouper dans « Autres » casserait cet ordre. |
| Regroupement des dates | Hebdomadaire | Ne sert que si l’un des deux champs est une date. |
| Masquer « Aucun » | Non coché | À cocher pour retirer la catégorie « Aucun » du graphique. |

**4. Donnez un nom**

FAP propose un titre à partir de vos choix, par exemple « Nombre de tickets par Status et Priority ». Vous pouvez le remplacer ; il doit compter au moins 3 caractères. La description apparaît ensuite dans la liste des graphiques, au survol de l’icône ⓘ : écrivez-y la question à laquelle le graphique répond.

Cliquez enfin sur Enregistrer. Le graphique s’ouvre aussitôt.

<figure>

![L’aperçu d’un graphique en colonnes empilées, prêt à enregistrer : les options d’affichage, le titre proposé et la description à gauche](/img/fiches/graphiques-personnalises/figure-108.png)

<figcaption>Figure 108 – L’aperçu en colonnes empilées, prêt à enregistrer</figcaption>
</figure>

## Choisir le type {#choisir-le-type}

Le champ « Grouper par » décide des types disponibles.

| Grouper par | Types proposés |
| --- | --- |
| Vide | Barres horizontales, Colonnes, Pareto, Anneau, Courbe, Aire |
| Rempli | Colonnes empilées, Barres horizontales empilées, Côte à côte, Empilé 100 %, Barres horizontales 100 %, Pareto empilé, Carte de chaleur, Courbes, Aires empilées |

Un type grisé n’est pas disponible pour vos données. Survolez-le : FAP vous dit pourquoi, et quoi changer. Par exemple, Colonnes demande de vider « Grouper par », et Carte de chaleur de le remplir.

Quelques repères pour les types avec regroupement :

- **Comparer des quantités** : Colonnes empilées, ou Barres horizontales empilées si les noms sont longs.
- **Comparer des proportions** : Empilé 100 % ou Barres horizontales 100 %. Attention, une colonne d’un seul ticket est aussi haute qu’une colonne de 55 : gardez les quantités en tête.
- **Repérer une concentration** : Carte de chaleur. Plus la case est foncée, plus elle compte de tickets, et le nombre y est écrit.
- **Suivre une évolution** : Courbes ou Aires empilées, avec un champ de date. Évitez les courbes pour des étapes ou des priorités : une valeur sans ticket n’a pas de point, et la ligne la traverse comme si elle existait.

<figure>

![La carte de chaleur des mêmes données : une case par étape et par priorité, la plus foncée compte 19 tickets](/img/fiches/graphiques-personnalises/figure-109.png)

<figcaption>Figure 109 – Les mêmes données en carte de chaleur</figcaption>
</figure>

## Lire et explorer {#lire-et-explorer}

Ouvrez un graphique personnalisé en cliquant sur son nom dans la liste. Au-dessus du graphique, FAP rappelle ses réglages et le nombre de tickets trouvés.

- **Filtrer** : le panneau de gauche propose notamment la période, les étapes, les types de tickets, les priorités, les résolutions, les features, les versions, les classes de service, les labels et les story points. La flèche ‹ replie le panneau.
- **Lire une valeur** : survolez une colonne pour voir le nombre de tickets de chaque couleur.
- **Voir les tickets** : cliquez sur une couleur dans une colonne. Ses tickets s’affichent à droite. Vous pouvez chercher dans la liste, ou l’afficher dans une fenêtre flottante, à déplacer et à redimensionner.
- **Choisir les colonnes de la liste** : cliquez sur Colonnes, puis cochez par exemple Priorité, Vieillissement, Temps de cycle ou Date d’échéance.
- **Réunir plusieurs sélections** : activez Sélection multiple, ou cliquez en gardant la touche Maj enfoncée. La liste présente alors les tickets groupe par groupe.
- **Ouvrir un ticket** : cliquez sur sa ligne pour voir son parcours, étape par étape. Les flèches passent au ticket suivant, et une icône l’ouvre dans Jira.
- **Exporter** : le bouton « … », en haut à droite du graphique, propose Image, Data et Imprimer. Le bouton voisin affiche le graphique en plein écran.

<figure>

![Deux parties du graphique sélectionnées, Dev Done / High et Done / High : leurs 33 tickets sont listés à droite](/img/fiches/graphiques-personnalises/figure-110.png)

<figcaption>Figure 110 – Deux sélections réunies avec Sélection multiple : 33 tickets</figcaption>
</figure>

## Modifier, dupliquer, supprimer {#modifier-dupliquer-supprimer}

Les trois boutons se trouvent en haut à droite du graphique ouvert.

- **Modifier** rouvre le formulaire avec vos réglages. Changez-les, puis cliquez sur Enregistrer.
- **Dupliquer** ouvre une copie, nommée « Copie de… ». FAP n’accepte pas deux graphiques de même configuration : changez au moins un réglage avant d’enregistrer. Un lien ouvre le graphique existant.
- **Supprimer** demande une confirmation et vous dit si le graphique est affiché dans un tableau de bord personnalisé. Lisez cette ligne avant de cliquer sur OK.

<figure>

![La confirmation de suppression, qui précise que le graphique n’est affiché dans aucun tableau de bord personnalisé](/img/fiches/graphiques-personnalises/figure-111.png)

<figcaption>Figure 111 – La confirmation de suppression</figcaption>
</figure>

## Deux exemples {#exemples}

### Où s’accumule le travail prioritaire ? {#exemple-accumulation}

- **Réglages** : Graphique par Status, Grouper par Priority, Compter les tickets, Colonnes empilées.
- **Ce que montre la figure 108** : sur 87 tickets, 55 sont terminés (Done) et 32 ne le sont pas. Parmi ces 32 tickets, 26 se trouvent en Dev Done, dont 14 de priorité High et 1 Highest.
- **Ce que l’équipe peut en faire** : d’après le nom de l’étape, ces tickets sont développés, mais pas encore livrés. Avant de commencer un nouveau ticket, regardez ce qui bloque la suite. Cliquez sur la couleur High de Dev Done pour lister les 14 tickets et choisir ceux à finir en premier.

### Nos priorités font-elles encore la différence ? {#exemple-priorites}

- **Réglages** : les mêmes, avec le type Empilé 100 %. Dupliquez le premier graphique, puis changez le type.
- **Ce que montrent les données** : parmi les 55 tickets terminés, 14 sont Highest et 19 High, soit 60 % des tickets dans les deux priorités les plus hautes. Seuls 5 sont Low.
- **Ce que l’équipe peut en faire** : si la majorité des tickets est prioritaire, la priorité n’aide plus à choisir. Parlez-en avec le Product Owner en revue de backlog.

## Bon à savoir {#bon-a-savoir}

- Un graphique personnalisé apparaît dans la liste des graphiques du produit où vous l’avez créé.
- Vous pouvez l’ajouter à un tableau de bord personnalisé, comme une carte : voir [2.9 Les réglages du produit — Tableaux de bord personnalisés](./produit-reglages.md#tableaux-de-bord-personnalises).
- Dans la liste, survolez l’icône ⓘ d’un graphique pour revoir sa description, sa configuration, son type et les tableaux de bord qui l’utilisent.
- Un graphique personnalisé n’a ni bouton Analyser avec Alice ni mode Tableau. Pour les chiffres, survolez les colonnes ou choisissez la carte de chaleur.
- Le nombre de tickets dépend des filtres. Vérifiez la période et les types de tickets avant de comparer deux graphiques.
- Les couleurs peuvent changer d’un type de graphique à l’autre. Fiez-vous à la légende.

## Voir aussi {#voir-aussi}

[2.5 Les graphiques](./produit-graphiques.md) · [2.9 Les réglages du produit — Tableaux de bord personnalisés](./produit-reglages.md#tableaux-de-bord-personnalises)
