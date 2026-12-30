---
id: mcp-securite-depannage
slug: /mcp-securite-depannage
title: "9.7 Sécurité et dépannage"
sidebar_label: "9.7 Sécurité et dépannage"
sidebar_position: 7
guide_version: "8.2"
---

Cette fiche rassemble ce qui protège vos données quand Claude lit FAP, puis les messages d’erreur courants et leur solution.

## Ce qui protège vos données {#protection}

- **Lecture seule** : Claude ne peut rien modifier, ni dans FAP ni dans Jira.
- **Vos droits, pas plus** : Claude lit FAP avec les droits de la personne connectée, dans les limites choisies par l’administrateur.
- **Un accès qui expire** : chaque accès a une date de fin.
- **Une coupure immédiate** : un administrateur peut révoquer à tout moment une clé, un accès distant ou une connexion. Désactiver l’accès MCP de l’instance coupe aussitôt tous les accès. Voir [9.2 Suivre et révoquer](./mcp-gerer-acces.md#suivre-et-revoquer).

## Ce que FAP enregistre {#journal-audit}

| FAP enregistre, pour chaque appel | FAP n’enregistre pas |
| --- | --- |
| La date | La clé secrète |
| L’outil appelé et les données consultées | Le contenu des réponses |
| Le résultat | Vos conversations avec Claude |
| L’adresse IP et le logiciel client | |

Seuls les administrateurs consultent ce journal. Il est conservé 365 jours par défaut. Voir [9.2 Consulter le journal](./mcp-gerer-acces.md#journal).

## Protéger votre clé {#proteger-cle}

Cette section ne concerne que les personnes qui utilisent une clé.

- Gardez la clé dans votre gestionnaire de mots de passe.
- Ne l’écrivez jamais dans un fichier, une commande, un ticket ou un message.
- Ne faites ni capture ni partage d’écran pendant que vous la saisissez.
- Ne publiez ni l’extension ni le plugin : ils sont réservés à votre organisation.

**Si la clé est perdue, ou en cas de doute**

1. Demandez à votre administrateur de la révoquer.
2. Demandez-lui une nouvelle clé.
3. Installez la nouvelle clé (voir [9.4 Renouveler votre clé](./mcp-connecter-jira.md#renouveler)).

## Messages d’erreur {#messages-erreur}

Les messages des outils de FAP sont en anglais. Cherchez le début du vôtre dans le tableau de votre situation.

### Toutes les éditions {#erreurs-toutes}

| Message ou constat | Cause probable | Que faire |
| --- | --- | --- |
| « MCP access is disabled for this FAP instance. … » | L’accès MCP est désactivé sur l’instance | Demandez à l’administrateur de l’[activer](./mcp-gerer-acces.md#activer) |
| « … does not give access to this data: … » | Votre accès est limité à certains domaines (par exemple sans DORA) ou projets | C’est normal si la limite est voulue ; sinon, demandez un accès plus large |
| « Too many requests to FAP. Retry in … seconds. » | Plus de 120 appels par minute | Attendez le délai indiqué |
| Les outils de FAP apparaissent deux fois | Deux connexions à FAP sont actives ensemble, par exemple le connecteur et l’extension | N’en gardez qu’une par conversation |

### FAP Cloud, avec un accès distant {#erreurs-cloud}

| Message ou constat | Cause probable | Que faire |
| --- | --- | --- |
| La page de FAP dit que vous n’avez pas d’accès distant | Aucun accès distant actif à votre nom | Demandez-en un à l’administrateur, puis cliquez de nouveau sur **Connect** |
| « Your FAP connection has expired or was revoked. … » | La connexion a été révoquée, ou l’accès distant a expiré ou a été révoqué | Cliquez de nouveau sur **Connect** ; si l’accès a expiré, demandez-en un nouveau |
| Claude Desktop ne propose pas le connecteur | Claude Desktop n’a pas été redémarré depuis l’ajout | Quittez complètement Claude Desktop, puis rouvrez-le |

### Add-on Jira, avec une clé {#erreurs-jira}

| Message ou constat | Cause probable | Que faire |
| --- | --- | --- |
| « Invalid or expired API key. Contact your FAP administrator. » | La clé a expiré (30 jours), a été révoquée ou est mal copiée | Demandez une nouvelle clé, puis [réinstallez-la](./mcp-connecter-jira.md#renouveler) |
| « FAP_API_KEY is not a valid FAP MCP key … » | La clé est incomplète, ou collée à la suite de l’ancienne | Désinstallez l’extension, puis [réinstallez-la](./mcp-connecter-jira.md#installer-extension) avec la clé seule |
| « MCP access is not available on this FAP server: … » | L’adresse de l’API est erronée | Vérifiez l’adresse : `https://marketplace.wiveez.com/api` |
| « The FAP subscription or the add-on license of this instance is not active. … » | La licence de l’add-on est inactive sur le site Jira | Voyez avec l’administrateur Jira |
| Claude répond que le serveur FAP n’est pas connecté | L’extension est désactivée, ou la conversation n’est pas dans le chat de Claude Desktop | [Activez l’extension](./mcp-connecter-jira.md#installer-extension), puis posez la question dans le chat de Claude Desktop |
| Claude propose des connecteurs « Flow Analytics Pro (…) », mais pas l’extension | Vous êtes dans une session Claude Code dans le cloud, qui ne voit pas les extensions de votre poste | Ouvrez une conversation de chat dans Claude Desktop |

## Voir aussi {#voir-aussi}

[9.2 Gérer les accès MCP](./mcp-gerer-acces.md) · [9.3 Connecter Claude à FAP Cloud](./mcp-connecter-cloud.md) · [9.4 Connecter Claude à l’add-on Jira](./mcp-connecter-jira.md) · [9.6 Utiliser FAP dans Claude](./mcp-utiliser.md)
