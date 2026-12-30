---
id: mcp-gerer-acces
slug: /mcp-gerer-acces
title: "9.2 Gérer les accès MCP"
sidebar_label: "9.2 Gérer les accès MCP"
sidebar_position: 2
guide_version: "8.2"
---

Cette fiche s’adresse à l’administrateur. Pour connecter Claude avec un accès déjà créé, voir [9.3 Connecter Claude à FAP Cloud](./mcp-connecter-cloud.md).

## À quoi sert cet écran {#a-quoi-sert-cet-ecran}

La page Accès MCP décide qui peut interroger FAP depuis Claude. Vous y activez l’accès pour toute l’instance, vous créez un accès par personne, vous suivez son utilisation et vous le révoquez si besoin.

## Comment y accéder {#comment-y-acceder}

| Édition | Chemin | Qui y a accès |
| --- | --- | --- |
| Cloud | Icône Réglages, en bas du menu › onglet Accès MCP | Les rôles Admin et SuperAdmin |
| Add-on Jira (Module Jira) | Icône Réglages, en bas du menu › onglet Accès MCP | Les personnes qui ont la permission globale « Administrer Jira » |

Pour l’édition On-Premise, la fiche 9.5 arrive.

La page a trois onglets : **Clés**, **Journal** et **Télécharger le plugin**. L’onglet Clés réunit les clés et les accès distants.

<figure>

![La page Accès MCP, onglet Clés : l’interrupteur, les boutons Créer une clé et Créer un accès distant, puis un accès distant et ses trois connexions](/img/fiches/mcp-gerer-acces/figure-113.png)

<figcaption>Figure 113 – La page Accès MCP, avec un accès distant et ses connexions</figcaption>
</figure>

## Activer l’accès MCP {#activer}

1. Ouvrez la page Accès MCP.
2. Cliquez sur l’interrupteur en haut de la page.
3. Dans la fenêtre « Activer l’accès MCP ? », cliquez sur **Activer**.

L’interrupteur vaut pour toute l’instance. Tant que l’accès MCP est désactivé, les deux boutons de création sont grisés.

Pour le désactiver, cliquez de nouveau sur l’interrupteur, puis sur **Désactiver**. Tous les accès cessent aussitôt de fonctionner. Ils ne sont pas révoqués : ils fonctionnent de nouveau si vous réactivez l’accès MCP.

## Accès distant ou clé {#acces-distant-ou-cle}

Dans les deux cas, l’accès est nominatif : il porte les droits de la personne qui l’utilise, jamais les vôtres.

| | Accès distant | Clé |
| --- | --- | --- |
| Éditions | Cloud | Cloud et add-on Jira |
| Sert à | Connecter claude.ai, Claude Desktop ou Claude Code, sans rien installer | Utiliser l’extension pour Claude Desktop ou le plugin pour Claude Code |
| Ce que vous transmettez | Rien : la personne se connecte avec son compte FAP | La clé secrète et le fichier à installer |
| Durée | 90 jours proposés, de 1 à 365 jours | Cloud : 90 jours proposés, de 1 à 365 jours. Add-on Jira : 30 jours, imposés |
| Nombre | Un seul accès distant actif par personne et par instance | — |

**En Cloud, préférez l’accès distant** : il n’y a ni secret à transmettre, ni fichier à installer.

## Créer un accès distant (Cloud) {#creer-acces-distant}

1. Dans l’onglet **Clés**, cliquez sur **Créer un accès distant**.
2. Dans **Nom**, saisissez un nom qui permet de reconnaître l’accès, par exemple « Claude — Marie ».
3. Dans **Bénéficiaire**, tapez le nom de la personne.
4. Choisissez la personne dans la liste des membres de l’instance.
5. Vérifiez l’**Expiration**, en jours : 90 par défaut, de 1 à 365.
6. Cochez les **Domaines** à ouvrir : Métriques de flux, Métriques DORA, ou les deux.
7. Si besoin, limitez l’accès : voir [Restreindre un accès](#restreindre).
8. Cliquez sur **Créer l’accès distant**.
9. Prévenez la personne qu’elle peut connecter Claude, avec la fiche [9.3](./mcp-connecter-cloud.md).

À l’ouverture de la fenêtre, seul le domaine Métriques de flux est coché. Pensez à cocher Métriques DORA si la personne en a besoin.

<figure>

![La fenêtre Créer un accès distant : nom, bénéficiaire, expiration à 90 jours, domaines et restrictions](/img/fiches/mcp-gerer-acces/figure-114.png)

<figcaption>Figure 114 – La fenêtre Créer un accès distant</figcaption>
</figure>

Aucune clé ne s’affiche : il n’y a rien à copier ni à transmettre.

Un seul accès distant suffit pour plusieurs logiciels, par exemple claude.ai et Claude Code : chacun apparaît sous l’accès, dans la zone Connexions.

## Restreindre un accès {#restreindre}

Les restrictions sont facultatives. Elles se règlent de la même façon pour un accès distant et pour une clé, au moment de la création.

1. Cochez **Limiter la clé à certaines ressources**. La liste des ressources apparaît.
2. Cochez les projets et les programmes à ouvrir.

<figure>

![La fenêtre de création avec les restrictions : la case Limiter la clé à certaines ressources est cochée, la liste des projets et des programmes est affichée](/img/fiches/mcp-gerer-acces/figure-115.png)

<figcaption>Figure 115 – Les restrictions : choisir les projets et les programmes</figcaption>
</figure>

Seules les ressources auxquelles le bénéficiaire a déjà accès sont acceptées. Une restriction ne donne donc jamais un droit de plus.

## Créer une clé {#creer-cle}

1. Dans l’onglet **Clés**, cliquez sur **Créer une clé**.
2. Dans **Nom**, saisissez un nom qui permet de reconnaître la clé, par exemple « Claude Desktop — Marie ».
3. Dans **Bénéficiaire**, tapez le nom de la personne.
4. Choisissez la personne dans la liste.
5. Vérifiez l’**Expiration**.
6. Cochez les **Domaines** à ouvrir.
7. Si besoin, limitez la clé : voir [Restreindre un accès](#restreindre).
8. Cliquez sur **Créer la clé**.
9. Copiez la clé tout de suite : elle ne s’affiche qu’une fois.
10. Transmettez-la à la personne par un canal sûr, par exemple un gestionnaire de mots de passe partagé. Jamais par un ticket ni un canal public.

Dans l’add-on Jira, la personne suit ensuite la fiche [9.4 Connecter Claude à l’add-on Jira](./mcp-connecter-jira.md).

<figure>

![La fenêtre Créer une clé d’accès MCP : mêmes champs que pour un accès distant, avec le bouton Créer la clé](/img/fiches/mcp-gerer-acces/figure-116.png)

<figcaption>Figure 116 – La fenêtre Créer une clé d’accès MCP, dans l’édition Cloud</figcaption>
</figure>

**Dans l’add-on Jira**, trois différences :

- l’expiration est de 30 jours, imposés ;
- vous cherchez le bénéficiaire parmi les utilisateurs Jira, et la liste des clés l’affiche par son identifiant de compte Atlassian. Mettez donc son nom dans le nom de la clé ;
- si le bouton **Copier** ne fonctionne pas, la clé est déjà sélectionnée : copiez-la avec Cmd+C, ou Ctrl+C sous Windows.

Sans restriction, une clé de l’add-on Jira ouvre les projets FAP dont la personne voit le projet ou le board Jira, ainsi que les programmes et les vues DORA de l’instance.

## Télécharger le plugin ou l’extension {#telecharger}

Ces fichiers ne servent qu’avec une clé.

1. Ouvrez l’onglet **Télécharger le plugin**.
2. Repérez la ligne du fichier voulu : **Plugin pour Claude Code** ou **Extension pour Claude Desktop**.
3. Cliquez sur **Télécharger**.
4. Notez l’empreinte SHA-256 affichée sur la même ligne : elle permet de vérifier que le fichier n’a pas été modifié.
5. Remettez le fichier et l’empreinte à la personne, par un canal interne.

<figure>

![L’onglet Télécharger le plugin : la version, puis le plugin et l’extension avec leur taille, leur empreinte masquée et un bouton Télécharger](/img/fiches/mcp-gerer-acces/figure-117.png)

<figcaption>Figure 117 – L’onglet Télécharger le plugin (empreintes masquées)</figcaption>
</figure>

L’onglet indique la version disponible. Il signale aussi les bénéficiaires qui ont utilisé une version plus ancienne lors de leur dernier appel : remettez-leur la nouvelle.

Ces fichiers sont réservés à votre organisation : ne les publiez pas.

## Suivre et révoquer {#suivre-et-revoquer}

Dans l’onglet Clés, chaque ligne indique le type (clé ou accès distant), le statut, le bénéficiaire, les domaines, les restrictions, les dates de création et d’expiration, et la dernière utilisation. Sous un accès distant, la zone **Connexions** liste les logiciels connectés.

| Vous voulez couper | Vous cliquez sur | Effet |
| --- | --- | --- |
| Un seul logiciel | **Révoquer la connexion**, sur sa ligne | Les autres connexions restent actives. La personne peut se reconnecter. |
| Tout l’accès d’une personne | **Révoquer**, sur la ligne de l’accès | L’accès et toutes ses connexions s’arrêtent. C’est irréversible. |
| Toute l’instance | L’interrupteur, en haut de la page | Tous les accès s’arrêtent, jusqu’à la réactivation. |

FAP vous demande de confirmer. Après une révocation, Claude ne peut plus lire de données dès son prochain appel.

<figure>

![La fenêtre Révoquer cette connexion ? avec les boutons Annuler et Révoquer](/img/fiches/mcp-gerer-acces/figure-118.png)

<figcaption>Figure 118 – La confirmation avant de révoquer une connexion</figcaption>
</figure>

Révoquez une clé dès qu’elle est perdue ou en cas de doute, puis créez-en une nouvelle.

Surveillez la colonne **Expirera le**. Pour remplacer une clé, créez la nouvelle avant cette date, puis révoquez l’ancienne une fois la nouvelle en place. Un accès distant étant unique par personne, révoquez d’abord l’ancien s’il est encore actif, puis créez le nouveau : la personne devra cliquer de nouveau sur **Connect** dans Claude.

## Consulter le journal {#journal}

L’onglet **Journal** enregistre les appels de Claude, les connexions autorisées et les actions d’administration, comme l’activation de l’accès MCP.

<figure>

![L’onglet Journal : les filtres, les boutons Filtrer, RÀZ et Exporter en CSV, puis la liste des événements](/img/fiches/mcp-gerer-acces/figure-119.png)

<figcaption>Figure 119 – L’onglet Journal</figcaption>
</figure>

- **Filtrer** : choisissez une personne, une clé ou un accès distant, un outil client, un outil ou une action, un type de ressource, un résultat ou une période, puis cliquez sur **Filtrer**. **RÀZ** efface les filtres.
- **Lire une ligne** : la date, la catégorie, le résultat, la personne, l’outil appelé, les ressources consultées et le logiciel client.
- **Garder une copie** : cliquez sur **Exporter en CSV**. FAP télécharge le fichier `mcp-audit.csv`.

Seuls les administrateurs consultent le journal. Il est conservé 365 jours par défaut et garde aussi l’adresse IP de chaque appel.

FAP n’enregistre ni la clé secrète, ni le contenu des réponses, ni les conversations avec Claude.

## Bon à savoir {#bon-a-savoir}

- Donnez à chaque personne son propre accès : le journal et les droits restent justes.
- Limitez les domaines et les projets à ce dont la personne a besoin.
- Dites à la personne que ses appels sont enregistrés.

## Voir aussi {#voir-aussi}

[9.1 Présentation du serveur MCP](./serveur-mcp.md) · [9.3 Connecter Claude à FAP Cloud](./mcp-connecter-cloud.md) · [9.4 Connecter Claude à l’add-on Jira](./mcp-connecter-jira.md) · [1.3 Se connecter à FAP](../1-prise-en-main/se-connecter.md) · [9.7 Sécurité et dépannage](./mcp-securite-depannage.md)
