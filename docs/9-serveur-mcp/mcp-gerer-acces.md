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
| Cloud | Paramètres de l’instance › Accès MCP | Les rôles Admin et SuperAdmin |
| Add-on Jira (Module Jira) | Icône Réglages, en bas de la barre latérale › Accès MCP | Les personnes qui ont la permission globale « Administrer Jira » |

Pour l’édition On-Premise, la fiche 9.5 arrive.

## Activer l’accès MCP {#activer}

1. Ouvrez la page Accès MCP.
2. Activez l’interrupteur en haut de la page.

L’interrupteur vaut pour toute l’instance. Le désactiver coupe aussitôt tous les accès.

## Accès distant ou clé {#acces-distant-ou-cle}

Votre édition décide du type d’accès à créer. Dans les deux cas, l’accès porte les droits de la personne qui l’utilise, jamais les vôtres.

| | Accès distant | Clé |
| --- | --- | --- |
| Édition | Cloud | Add-on Jira |
| Ce que vous transmettez | Rien : la personne se connecte avec son compte FAP | Une clé secrète, et le fichier à installer |
| Durée | 90 jours par défaut, de 1 à 365 jours | 30 jours, imposés |
| La personne lit ensuite | [9.3 Connecter Claude à FAP Cloud](./mcp-connecter-cloud.md) | 9.4 Connecter Claude à l’add-on Jira (à venir) |

## Créer un accès distant (Cloud) {#creer-acces-distant}

1. Sur la page Accès MCP, cliquez sur **Créer un accès distant**.
2. Remplissez les champs, d’après le tableau ci-dessous.
3. Validez.
4. Prévenez la personne qu’elle peut connecter Claude.

| Champ | Ce que vous indiquez |
| --- | --- |
| Nom | Un nom qui permet de reconnaître l’accès, par exemple « Claude — Marie » |
| Bénéficiaire | La personne qui utilisera l’accès. Elle doit être membre de l’instance. |
| Expiration | 90 jours par défaut, de 1 à 365 jours |
| Domaines | Flow Metrics, DORA Metrics, ou les deux |
| Restrictions (facultatives) | Les projets, programmes ou vues DORA auxquels limiter l’accès |

Aucun secret ne s’affiche : il n’y a rien à copier ni à transmettre.

Une personne a au plus un accès distant actif par instance. Il lui suffit pour plusieurs logiciels, par exemple claude.ai et Claude Code : chacun apparaît comme une connexion sous son accès.

## Créer une clé (add-on Jira) {#creer-cle}

1. Sur la page Accès MCP, ouvrez l’onglet **Clés**.
2. Cliquez sur **Créer une clé**.
3. Remplissez les champs, d’après le tableau ci-dessous.
4. Cliquez sur **Créer la clé**.
5. Copiez la clé tout de suite : elle ne s’affiche qu’une fois.
6. Transmettez-la à la personne par un canal sûr, par exemple un gestionnaire de mots de passe partagé. Jamais par un ticket ni un canal public.

| Champ | Ce que vous indiquez |
| --- | --- |
| Nom | Mettez-y le nom de la personne, par exemple « Claude Desktop — Marie ». La liste des clés affiche le bénéficiaire par son identifiant de compte Atlassian, pas par son nom. |
| Bénéficiaire | Tapez le début du nom de la personne, puis choisissez-la dans la liste. L’adresse e-mail n’est pas proposée. |
| Expiration | 30 jours, imposés |
| Domaines | Flow Metrics, DORA Metrics, ou les deux |
| Restrictions (facultatives) | Les projets, programmes ou vues DORA auxquels limiter la clé |

Si le bouton **Copier** ne fonctionne pas dans Jira, la clé est déjà sélectionnée : copiez-la avec Cmd+C, ou Ctrl+C sous Windows.

Sans restriction, une clé ouvre les projets FAP dont la personne voit le projet ou le board Jira, ainsi que les programmes et les vues DORA de l’instance.

La personne a aussi besoin du fichier à installer :

1. Ouvrez l’onglet **Télécharger le plugin**.
2. Téléchargez le fichier de la ligne **Extension pour Claude Desktop**.
3. Notez son empreinte SHA-256, affichée sur la même ligne.
4. Remettez le fichier et l’empreinte à la personne, par un canal interne.

Ces fichiers sont réservés à votre organisation : ne les publiez pas.

## Suivre et révoquer {#suivre-et-revoquer}

Vous pouvez couper, à tout moment et du plus précis au plus large :

- **une connexion** : un seul logiciel, sous l’accès distant d’une personne ;
- **un accès distant ou une clé** : tout l’accès de la personne ;
- **l’accès MCP de l’instance** : tous les accès, avec l’interrupteur en haut de la page.

Révoquez une clé dès qu’elle est perdue ou en cas de doute, puis créez-en une nouvelle.

Surveillez aussi les dates d’expiration. Pour les clés, elles figurent dans la colonne « Expirera le » : créez la nouvelle clé avant cette date, puis révoquez l’ancienne une fois la nouvelle en place.

## Consulter le journal {#journal}

FAP enregistre chaque appel de Claude : la date, l’outil appelé, les données consultées, le résultat, l’adresse IP et le logiciel client. Seuls les administrateurs consultent ce journal, sur la page Accès MCP. Il est conservé 365 jours par défaut.

FAP n’enregistre ni la clé secrète, ni le contenu des réponses, ni les conversations avec Claude.

## Bon à savoir {#bon-a-savoir}

- Donnez à chaque personne son propre accès : le journal et les droits restent justes.
- Limitez les domaines et les projets à ce dont la personne a besoin.
- Dites à la personne que ses appels sont enregistrés.

## Voir aussi {#voir-aussi}

[9.1 Présentation du serveur MCP](./serveur-mcp.md) · [9.3 Connecter Claude à FAP Cloud](./mcp-connecter-cloud.md) · [1.3 Se connecter à FAP](../1-prise-en-main/se-connecter.md)
