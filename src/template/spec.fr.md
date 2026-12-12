---
projet: <nom court>
date: {{date}}
langue: fr
scoperun: {{version}}
mise_en_ligne: <oui|non>
donnees_sensibles: <oui|non>
---

# <Nom du projet>

> <L'idée en une phrase>

## 1. Pour qui et pourquoi

## 2. Ce que fait l'utilisateur (parcours)
1. …

## 3. Ce que l'outil doit faire
- <une ligne par fonction, vérifiable>

## 4. Informations gardées et données personnelles

> **Clés et données sensibles** — Lance startrun avant l'étape 1, ton projet en a besoin. Dans Claude Code, tape : lance npx startrun (seulement si donnees_sensibles: oui)

## 5. Services extérieurs

## 6. Pas dans la première version

## 7. Comment on saura que ça marche

## 8. Choix techniques (expliqués simplement)

## 9. Apparence (pour la fin)
<allure choisie, sites aimés : 2 ou 3 lignes>

## 10. Étapes de construction

> Conseil : tape `/clear` entre deux étapes, Claude repart de ta spec et consomme moins. Si Claude consomme beaucoup, tape : lance npx diagrun

### Étape 1 — <titre>
- Objectif : <ce qui marche à la fin de l'étape, en une phrase>
- Ce que Claude fait :
  - mettre en place le projet (dossiers, paquets)
  - <1 à 3 autres points concrets>
- Ce qu'il te faut avant : <compte, clé, photos… ou « rien »>
- Pas dans cette étape : <ce qui vient plus tard>
- Tu vérifies :
  - <ce que tu fais et ce que tu vois>
  - <un cas d'erreur géré proprement>

### Étape N — Habillage
- Objectif : ton outil a l'allure décrite en section 9.
- Ce que Claude fait :
  - appliquer l'apparence de la section 9
- Ce qu'il te faut avant : <logo, couleurs… ou « rien »>
- Pas dans cette étape : de nouvelles fonctions.
- Tu vérifies :
  - <ce que tu fais et ce que tu vois>
- Avant de mettre en ligne, tape : lance npx shiprun (seulement si mise_en_ligne: oui)

## 11. Questions à trancher
- … *(proposé par Claude)*

## 12. Comment lancer chaque étape

Dans Claude Code, colle ce prompt en remplaçant [N] par le numéro de l'étape (pour l'étape 2 : « Fais uniquement l'étape 2 »). Sur la page, le bouton « Copier » de chaque étape le fait pour toi.

```text
Lis SCOPE.md en entier. Fais uniquement l'étape [N], rien d'autre.
Avant de commencer, vérifie que les logiciels nécessaires sont installés (commande de version).
S'il en manque un, propose de me guider pas à pas pour l'installer sur mon ordinateur, une action à la fois, et attends ma confirmation.
Si une chose de « Ce qu'il te faut avant » manque (compte, clé, fichier), propose de me guider pour l'obtenir.
Pour une clé, dis-moi où la coller (fichier .env) : ne me demande jamais de te l'envoyer dans la conversation.
Respecte la ligne « Pas dans cette étape ».
Garde une apparence simple tant qu'on n'est pas à l'étape « Habillage ».
À la fin, montre-moi comment faire les vérifications de « Tu vérifies ».
```
