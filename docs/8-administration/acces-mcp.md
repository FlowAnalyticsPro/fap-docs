---
id: acces-mcp
slug: /acces-mcp
title: "8.5 L’accès MCP"
sidebar_label: "8.5 L’accès MCP"
sidebar_position: 5
guide_version: "8.1"
editions: [cloud, on-premise]
help:
  objective: "Ouvrir les métriques de l’instance aux assistants IA comme Claude, par le protocole MCP, et garder la trace de chaque accès."
  keyPoints:
    - "Un accès distant suffit pour claude.ai, Claude Desktop, le mobile et Claude Code : la personne se connecte avec son compte FAP, sans rien installer."
    - "Une clé sert au plugin Claude Code et à l’extension Claude Desktop, à télécharger dans l’onglet Télécharger le plugin."
    - "Chaque accès est nominatif, porte les droits de son bénéficiaire, et chaque appel est enregistré dans le journal."
  video: false
---

## À quoi sert cet écran

MCP (Model Context Protocol) est le protocole qui permet à un assistant IA de lire les données d’une application. Avec l’accès MCP, une personne de votre organisation peut interroger FAP depuis Claude, en langage courant : « Où est le goulot du projet Paiement ? », « Quand les 40 tickets de la release seront-ils terminés ? », « Fais l’Analyse 360 de l’équipe ».

Le serveur MCP de FAP est **en lecture seule** : Claude lit les Métriques de flux (temps de flux, débit, travail en cours, efficience, prévision, vélocité) et les Métriques DORA, mais ne modifie rien dans FAP. Les chiffres sont calculés par FAP, comme dans les tableaux de bord.

Cet écran est réservé aux administrateurs de l’instance. Il sert à activer l’accès MCP, à créer les accès des personnes qui en ont besoin, à télécharger le plugin et l’extension pour Claude, et à consulter le journal des appels. La personne connecte ensuite Claude elle-même : voir la fiche [8.6 Connecter Claude à FAP](./connecter-claude.md).

## Comment y accéder

Paramètres de l’instance › onglet Accès MCP, à côté des onglets IA (Alice) et Jours ouvrés et horaires. L’onglet n’est visible que des administrateurs (rôles Admin et SuperAdmin).

L’écran a trois onglets : **Clés**, **Journal** et **Télécharger le plugin**.

<!-- Figure à ajouter : static/img/fiches/acces-mcp/figure-1.png
<figure>

![L’onglet Clés de la page Accès MCP, avec les accès distants et leurs connexions](/img/fiches/acces-mcp/figure-1.png)

<figcaption>Figure – L’onglet Clés de la page Accès MCP, avec les accès distants et leurs connexions</figcaption>
</figure>
-->

## Activer l’accès MCP

L’interrupteur en haut de l’écran active l’accès MCP pour toute l’instance. Il est désactivé par défaut, et chaque changement demande une confirmation.

Désactiver l’accès MCP coupe immédiatement toutes les clés et tous les accès distants de l’instance : plus aucun assistant ne lit de données. Ils ne sont pas révoqués pour autant : ils fonctionnent de nouveau à la réactivation, s’ils n’ont pas expiré entre-temps.

## Clé ou accès distant ?

FAP propose deux façons de donner accès à une personne. Dans les deux cas, l’accès est nominatif et porte **les droits de son bénéficiaire**, jamais ceux de l’administrateur qui le crée.

| | Accès distant | Clé |
| --- | --- | --- |
| Pour | claude.ai (navigateur et mobile), Claude Desktop et Claude Code, sans rien installer | Le plugin pour Claude Code, l’extension pour Claude Desktop, et les autres logiciels compatibles MCP |
| Ce que reçoit la personne | Rien : elle connecte Claude avec son propre compte FAP | Un secret `fap_mcp_…`, que vous lui transmettez |
| Combien | Un seul accès distant actif par personne | Autant que nécessaire |

Conseil : préférez l’accès distant. Il n’y a ni fichier à installer, ni secret à transmettre, et la personne se connecte comme sur FAP (e-mail et mot de passe, Google, Microsoft, Atlassian ou SSO de l’entreprise).

## Créer un accès distant

1. Dans l’onglet Clés, cliquez sur **Créer un accès distant**.
2. Remplissez la fenêtre :
   - **Nom** : un nom qui vous permet de reconnaître l’accès, par exemple « Claude — Marie ».
   - **Bénéficiaire** : la personne qui utilisera l’accès, à choisir parmi les membres de l’instance.
   - **Expiration** : de 1 à 365 jours, 90 par défaut.
   - **Domaines** : Métriques de flux, Métriques DORA, ou les deux.
   - **Restrictions (facultatives)** : cochez Limiter la clé à certaines ressources pour n’ouvrir que certains projets, programmes, vues DORA ou programmes DORA. Sans restriction, l’accès ouvre tout ce que voit le bénéficiaire.
3. Cliquez sur **Créer l’accès distant**.

Aucune clé ne s’affiche : prévenez simplement la personne qu’elle peut connecter Claude, et donnez-lui l’adresse du connecteur (voir la fiche [8.6](./connecter-claude.md)). Si elle a déjà un accès distant actif, la création est refusée : révoquez d’abord le premier.

<!-- Figure à ajouter : static/img/fiches/acces-mcp/figure-2.png
<figure>

![La fenêtre Créer un accès distant](/img/fiches/acces-mcp/figure-2.png)

<figcaption>Figure – La fenêtre Créer un accès distant</figcaption>
</figure>
-->

## Créer une clé

1. Dans l’onglet Clés, cliquez sur **Créer une clé**.
2. Remplissez les mêmes champs que pour un accès distant : nom, bénéficiaire, expiration, domaines et restrictions.
3. Validez. La clé (`fap_mcp_…`) s’affiche **une seule fois**, avec un bouton Copier.

Transmettez la clé au bénéficiaire par un canal sûr, jamais par un ticket ni un canal public. Une fois la fenêtre fermée, la clé n’est plus récupérable : en cas de perte, révoquez-la et créez-en une nouvelle.

## Suivre et révoquer les accès

La liste de l’onglet Clés indique pour chaque accès son type (Clé ou Accès distant), son statut (Active, Expirée, Révoquée), son bénéficiaire, son créateur, ses domaines, ses restrictions, ses dates de création et d’expiration, et sa dernière utilisation.

Sous chaque accès distant, la zone **Connexions** liste les logiciels que la personne a connectés, par exemple « Claude » pour claude.ai et Claude Desktop, ou « Claude Code ». Tant qu’elle ne s’est pas connectée, la zone indique « Aucune connexion pour l’instant ».

- **Révoquer la connexion** coupe un seul logiciel, par exemple après la perte d’un ordinateur. Les autres connexions restent actives, et la personne peut se reconnecter.
- **Révoquer** coupe tout l’accès, avec toutes ses connexions. C’est irréversible.

Un accès ne se modifie pas : pour changer ses domaines, ses restrictions ou sa durée, révoquez-le et créez-en un nouveau.

## Télécharger le plugin et l’extension

Le plugin et l’extension ne servent qu’avec une clé. Avec un accès distant, il n’y a rien à télécharger.

1. Ouvrez l’onglet **Télécharger le plugin**. Il indique la version disponible et, pour chaque fichier, sa taille et son empreinte SHA-256 :
   - **Plugin pour Claude Code** : `flow-analytics-pro-<version>.zip` ;
   - **Extension pour Claude Desktop** : `flow-analytics-pro-<version>.mcpb`.
2. Cliquez sur **Télécharger** en face du fichier voulu.
3. Remettez le fichier aux utilisateurs par un canal interne, avec son empreinte, qui leur permet de vérifier qu’il n’a pas été modifié.

Ces fichiers sont réservés à votre organisation : ne les publiez pas. Le plugin contient aussi les analyses guidées de FAP (diagnostic du flux, diagnostic DORA, prévision, revue Flow et DORA, Analyse 360), que vous pouvez ajouter à votre organisation Claude : voir la fiche [8.6](./connecter-claude.md#analyses-guidees).

Les mises à jour ne sont pas automatiques : quand une nouvelle version arrive, l’onglet indique combien de personnes utilisent encore une version plus ancienne. Remettez-leur la nouvelle.

<!-- Figure à ajouter : static/img/fiches/acces-mcp/figure-3.png
<figure>

![L’onglet Télécharger le plugin](/img/fiches/acces-mcp/figure-3.png)

<figcaption>Figure – L’onglet Télécharger le plugin</figcaption>
</figure>
-->

## Consulter le journal

L’onglet **Journal** enregistre chaque appel fait avec une clé ou un accès distant, et chaque action d’administration : date, catégorie, résultat, personne, clé ou accès distant, outil ou action, ressources consultées et logiciel client.

- **Filtres** : Personne, Clé ou accès distant, Outil client (distant), Outil ou action, Type de ressource, Résultat et période (Du, Au). Cliquez sur Filtrer pour appliquer, et sur RÀZ pour tout effacer.
- **Détails** : la fiche d’un événement donne en plus les paramètres demandés, la raison d’un refus, la version du logiciel client, la durée et l’adresse IP, et un identifiant de requête à donner au support.
- **Exporter en CSV** : les événements filtrés, 10 000 au plus, dans un fichier qui s’ouvre directement dans Excel.

Le journal est conservé 365 jours par défaut. Il n’enregistre jamais les clés, les jetons de connexion, le contenu des réponses ni les conversations avec l’assistant. Ses consultations et ses exports sont eux-mêmes journalisés.

<!-- Figure à ajouter : static/img/fiches/acces-mcp/figure-4.png
<figure>

![L’onglet Journal, avec ses filtres](/img/fiches/acces-mcp/figure-4.png)

<figcaption>Figure – L’onglet Journal, avec ses filtres</figcaption>
</figure>
-->

## Alertes par e-mail

Les administrateurs de l’instance reçoivent un e-mail quand un accès est utilisé de façon inhabituelle ou va expirer :

- **Nouvel outil client** : un accès est utilisé pour la première fois depuis un nouveau logiciel. Normal juste après la configuration ; sinon, vérifiez auprès du bénéficiaire.
- **Échecs d’authentification répétés** : une clé est refusée au moins 5 fois en 15 minutes. Un logiciel utilise peut-être encore une ancienne clé.
- **Volume d’appels anormal** : plus de 500 appels en une heure. Un assistant ou un script appelle peut-être FAP en boucle.
- **Clé qui expire dans 7 jours** : vaut aussi pour les accès distants. Un accès ne se prolonge pas : créez-en un nouveau si la personne en a encore besoin.

Chaque alerte apparaît aussi dans le journal.

## Bon à savoir

- **Module Jira** : l’accès MCP n’est pas encore disponible dans le module Jira. Il est prévu dans une prochaine version.
- **On-Premise** : le bouton Créer un accès distant n’apparaît que si l’hébergeur de FAP a déployé le service MCP distant. Si l’écran indique que l’accès MCP n’est pas disponible sur ce serveur, il s’agit aussi d’un réglage de l’hébergeur.
- **Aucun projet accessible** : un accès sans restriction ouvre les projets et programmes dont le bénéficiaire est **membre**. Si Claude ne trouve aucun projet, vérifiez d’abord que le bénéficiaire est membre d’au moins un projet, puis les restrictions de l’accès.
- **Données transmises à l’assistant** : des chiffres agrégés, les noms des projets, étapes, types de tickets et vues, et quelques clés de tickets. Aucun nom de personne ni adresse e-mail. Ces données sont ensuite traitées par le fournisseur de l’assistant choisi par votre organisation, selon ses propres conditions.
- **Informer les personnes** : l’accès est nominatif et chaque appel est journalisé. Dites-le à la personne à qui vous ouvrez un accès.

## Voir aussi

[8.6 Connecter Claude à FAP](./connecter-claude.md) · [1.3 Se connecter à FAP](../1-prise-en-main/se-connecter.md) · [2.8 L’Analyse 360](../2-produits/produit-analyse-360.md)
