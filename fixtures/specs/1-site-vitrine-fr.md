---
projet: atelier-lea
date: 2026-12-11
langue: fr
scoperun: 0.1.0
mise_en_ligne: oui
donnees_sensibles: oui
---

# Le site de l'Atelier Léa

> Un site simple pour présenter mon atelier de céramique et recevoir des demandes de cours.

## 1. Pour qui et pourquoi
Pour mes futurs élèves, surtout des gens du coin qui cherchent un cours d'essai. Aujourd'hui, tout passe par des messages Instagram que je perds, et personne ne trouve mes horaires.

## 2. Ce que fait l'utilisateur (parcours)
1. Il arrive sur la page d'accueil et voit des photos de l'atelier.
2. Il consulte les cours proposés, avec les horaires et les prix.
3. Il remplit le formulaire « Je veux essayer » (nom, e-mail, cours choisi).
4. Il voit un message de confirmation et reçoit un e-mail.

## 3. Ce que l'outil doit faire
- Afficher une page d'accueil avec 6 photos et un texte de présentation
- Afficher la liste des cours (titre, jour, heure, prix)
- Proposer un formulaire de demande de cours d'essai
- M'envoyer chaque demande par e-mail
- Envoyer un e-mail de confirmation à l'élève
- S'afficher correctement sur téléphone

## 4. Informations gardées et données personnelles
Le formulaire recueille un nom et une adresse e-mail. Rien n'est stocké sur le site : les demandes arrivent seulement dans ma boîte mail.

> **Clés et données sensibles** — Lance startrun avant l'étape 1, ton projet en a besoin. Dans Claude Code, tape : lance npx startrun

## 5. Services extérieurs
- Envoi d'e-mails (pour les demandes et les confirmations).

## 6. Pas dans la première version
- Paiement en ligne des cours
- Calendrier de réservation
- Blog
- Version en anglais

## 7. Comment on saura que ça marche
J'ouvre le site sur mon téléphone, je remplis le formulaire avec mon adresse, et je reçois deux e-mails : la demande et la confirmation.

## 8. Choix techniques (expliqués simplement)
- **Un site statique** (des pages fixes, rapides et peu coûteuses à héberger), généré avec Astro.
- **Hébergement gratuit** sur Netlify (le service qui met le site en ligne).
- **Formulaire** géré par Netlify Forms (il reçoit les demandes sans qu'on ait besoin d'un serveur à nous).

## 9. Apparence (pour la fin)
Chaleureux, avec les couleurs de la terre cuite. Léa aime le site de l'atelier « Terre & Feu » pour ses grandes photos. Elle a parlé de son logo pendant l'entretien : il sera ajouté à l'habillage.

## 10. Étapes de construction

> Conseil : tape `/clear` entre deux étapes, Claude repart de ta spec et consomme moins. Si Claude consomme beaucoup, tape : lance npx diagrun

### Étape 1 — La page d'accueil
- Objectif : le site existe sur ton ordinateur et montre l'atelier.
- Ce que Claude fait :
  - mettre en place le projet (dossiers, Astro)
  - la page d'accueil avec 6 photos et ton texte de présentation
  - des photos d'exemple à remplacer
- Ce qu'il te faut avant : ton texte de présentation (sinon Claude en met un provisoire).
- Pas dans cette étape : les cours, le formulaire, les couleurs et le logo.
- Tu vérifies :
  - j'ouvre le site sur mon ordinateur et je vois les photos et mon texte ;
  - je rétrécis la fenêtre : la page reste lisible.

### Étape 2 — Les cours
- Objectif : les visiteurs voient tes cours, avec horaires et prix.
- Ce que Claude fait :
  - une page « Cours » à partir d'une petite liste facile à modifier
  - un lien vers cette page depuis l'accueil
- Ce qu'il te faut avant : la liste de tes cours (titre, jour, heure, prix).
- Pas dans cette étape : le formulaire, le paiement.
- Tu vérifies :
  - je change un prix dans la liste, je recharge, je vois le nouveau prix ;
  - un cours sans prix s'affiche « prix sur demande » au lieu d'une case vide.

### Étape 3 — Le formulaire
- Objectif : un visiteur peut demander un cours d'essai et tout le monde est prévenu.
- Ce que Claude fait :
  - le formulaire « Je veux essayer » (nom, e-mail, cours choisi)
  - l'e-mail qui t'arrive à chaque demande
  - l'e-mail de confirmation pour l'élève
- Ce qu'il te faut avant : ton adresse e-mail de réception et un compte Netlify (gratuit).
- Pas dans cette étape : le paiement, le calendrier de réservation.
- Tu vérifies :
  - je remplis le formulaire et je reçois les deux e-mails ;
  - si je laisse l'e-mail vide, un message m'explique quoi corriger.

### Étape 4 — Habillage
- Objectif : le site a l'allure décrite en section 9.
- Ce que Claude fait :
  - les couleurs terre cuite, ton logo, les grandes photos
  - une vérification sur téléphone
- Ce qu'il te faut avant : ton logo et tes vraies photos.
- Pas dans cette étape : de nouvelles pages ou fonctions.
- Tu vérifies :
  - j'ouvre le site sur mon téléphone, je vois mon logo et les couleurs choisies.
- Avant de mettre en ligne, tape : lance npx shiprun

## 11. Questions à trancher
- Astro pour fabriquer le site *(proposé par Claude)*
- Netlify pour l'héberger gratuitement *(proposé par Claude)*
- Quel nom de domaine (adresse du site) ?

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
