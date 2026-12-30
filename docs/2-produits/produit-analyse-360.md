---
id: produit-analyse-360
slug: /produit-analyse-360
title: "2.8 L’Analyse 360"
sidebar_label: "2.8 L’Analyse 360"
sidebar_position: 8
guide_version: "8.1"
video: RTX6ao_vnCY
---

## À quoi sert cet écran

L’Analyse 360 fait le bilan complet d’un produit en une seule page : un verdict global, une note par dimension, les forces et les faiblesses, les corrélations entre indicateurs, les risques et des recommandations. Les chiffres, niveaux et scores sont calculés par FAP ; les textes d’analyse sont rédigés par Alice.

Le tableau de bord donne des repères, les graphiques le détail ; l’Analyse 360 relie les indicateurs entre eux et en tire un diagnostic. Elle s’adresse au Scrum Master, au coach agile, au Product Owner ou au manager qui prépare une rétrospective, une revue de performance ou un point avec les parties prenantes.

## Comment y accéder

En-tête du produit › Analyse 360.

## Ce que vous voyez

- **Le bandeau d’état**, en haut : l’état de l’analyse d’Alice et la date des données, les boutons d’export HTML et PDF, et le bouton qui lance l’analyse.
- **L’en-tête du rapport** : le nom du produit et le contexte du calcul : période configurée, flux configuré (nombre d’étapes actives et d’attente), types de tickets, cadence des sprints, vues DORA reliées, date des données.
- **La barre de navigation** : un lien par partie du rapport. La pastille de couleur devant chaque dimension rappelle son niveau. La barre reste visible pendant le défilement.
- **Verdict** : le score global sur 100, le verdict, le nombre de dimensions saines, en attention et critiques, et la synthèse d’Alice, avec un point positif et une action prioritaire.
- **Vue 360** : une carte par dimension notée, avec sa valeur, son niveau et son score sur 100, puis les forces et les faiblesses.
- **Indicateurs clés** : les chiffres essentiels du produit sur la période : travail en cours, débit moyen, temps de flux P50 et P85, efficacité de flux, tickets bloqués, taux de défauts, écoulement du travail en cours.
- **Une partie par dimension** (Débit, Prédictibilité, Temps de flux, Stabilité du flux, Ancienneté du WIP, Blocages, Efficience, Qualité) : l’analyse d’Alice, puis les indicateurs, graphiques et tableaux qui la justifient.
- **Des parties non notées**, selon les données disponibles : prévision, Story Points et temps de cycle, échéances, epics.
- **Corrélations et risques**, **Recommandations et questions de rétrospective**, et **Limites**, qui rappelle les précautions de lecture.

<figure>

![L’Analyse 360 : verdict et vue 360](/img/fiches/produit-analyse-360/figure-20.png)

<figcaption>Figure 20 – L’Analyse 360 : verdict et vue 360</figcaption>
</figure>

## Ce que vous pouvez faire

- **Lancer l’analyse d’Alice** : cliquez sur Lancer la première analyse. Dans la fenêtre qui s’ouvre, vous pouvez donner un contexte à Alice (facultatif, sans donnée confidentielle), puis cliquez sur Analyse IA. Alice rédige le rapport partie par partie ; le bandeau indique l’avancement, par exemple « Alice rédige l’analyse : 2 sections sur 15 ». Les chiffres restent consultables pendant ce temps.
- **Relancer l’analyse**, après une mise à jour des données : cliquez sur Nouvelle analyse.
- **Aller directement à une partie** : cliquez sur son nom dans la barre de navigation.
- **Lire l’analyse d’une dimension** : dans la Vue 360, cliquez sur Lire l’analyse d’Alice sous une carte ; Masquer l’analyse d’Alice la referme.
- **Lire une valeur précise** : survolez une barre ou un point d’un graphique.
- **Exporter le rapport** : cliquez sur HTML ou sur PDF. Le fichier porte le nom du produit et la date ; il reprend tout le rapport, textes d’Alice compris, et indique la date de l’export. C’est le format à partager avec ceux qui n’ont pas accès à FAP.

<figure>

![Corrélations, risques et recommandations](/img/fiches/produit-analyse-360/figure-21.png)

<figcaption>Figure 21 – Corrélations, risques et recommandations</figcaption>
</figure>

## Comment le lire

L’analyse note jusqu’à neuf dimensions : débit, prédictibilité, temps de flux, stabilité du flux, ancienneté du travail en cours, blocages, efficience, qualité et DORA. Chaque dimension reçoit un niveau : Sain, Attention, Critique, ou Non noté lorsque les données ne suffisent pas. La raison est alors indiquée, par exemple « moins de 6 cycles complets ».

Le verdict global résume l’ensemble : flux sain, sous tension, dégradé ou en crise.

Lisez le rapport du général au détail :

1. **Le verdict** dit si le flux va bien dans son ensemble.
2. **La Vue 360** montre où se situent les difficultés : commencez par les dimensions critiques.
3. **La partie de chaque dimension** explique pourquoi, chiffres et graphiques à l’appui.
4. **Les corrélations** relient les difficultés entre elles : par exemple, un taux de défauts élevé qui pèse sur la prédictibilité. Traiter la cause commune est souvent plus efficace que traiter chaque dimension séparément.
5. **Les recommandations** sont classées par priorité (Haute, Moyenne, Basse), avec la dimension visée, l’effort estimé et l’impact attendu.

Distinguez les deux sources : les chiffres, niveaux et scores sont calculés par FAP et se vérifient dans le reste de l’application ; les textes marqués « Rédigé par Alice » sont une interprétation, à discuter avec l’équipe.

### Quelques cas d’usage

| Situation | Ce que vous regardez | Ce que vous en tirez |
| --- | --- | --- |
| Préparer une rétrospective | Recommandations et questions de rétrospective | Une base de discussion : retenez une ou deux actions, pas toutes. |
| Faire le point avec le management | Verdict et Vue 360, exportés en PDF | Un état des lieux partagé, chiffré et daté. |
| Mesurer l’effet d’une action | Une nouvelle analyse quelques semaines plus tard, comparée à l’export précédent | Le score de la dimension visée doit progresser ; sinon, revoyez l’action. |
| Découvrir une équipe | Le rapport complet | Les points forts sur lesquels s’appuyer et les priorités à traiter. |

## Bon à savoir

- Si Alice est désactivée pour votre instance, l’Analyse 360 affiche les chiffres, niveaux et verdict calculés par FAP, sans les textes d’analyse.
- La dimension DORA n’est notée que si une vue DORA est liée au produit. La dimension qualité suppose qu’un type de ticket soit déclaré comme anomalie (voir [2.9, Types de tickets](./produit-reglages.md#types-de-tickets)).
- Les indicateurs portent sur la période de calcul du produit. Les parties marquées « État actuel » décrivent le travail en cours à la date des données.
- Les durées sont exprimées en jours ouvrés, selon les jours ouvrés du produit.
- L’Analyse 360 porte sur le produit entier : le sélecteur Vue du tableau de bord ne s’y applique pas.
- L’analyse d’Alice est conservée jusqu’au rechargement de la page : après un rechargement, lancez une nouvelle analyse. Pour garder une trace d’une analyse, exportez le rapport.
- Si les données sont actualisées après l’analyse, le bandeau l’indique : « pas à jour : les données ont été actualisées depuis cette analyse ». Lancez une nouvelle analyse pour mettre à jour les textes d’Alice.
- Un rapport exporté indique la date des données. S’il n’est plus à jour, relancez l’analyse.

## Voir aussi

[2.4 Les tableaux de bord](./produit-tableaux-de-bord.md) · [2.5 Les graphiques](./produit-graphiques.md) · [2.7 La prévision](./produit-prevision.md) · Partie 7 — Alice · [2.9 Les réglages du produit — Types de tickets](./produit-reglages.md#types-de-tickets) · [9.1 Présentation du serveur MCP](../9-serveur-mcp/serveur-mcp.md)
