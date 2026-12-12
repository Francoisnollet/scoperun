---
projet: conges-equipe
date: 2026-12-11
langue: fr
scoperun: 0.1.0
mise_en_ligne: non
donnees_sensibles: oui
---

# Les congés de l'équipe

> Une petite appli pour que mes 6 collègues posent leurs congés et voient qui est absent.

## 1. Pour qui et pourquoi
Pour notre équipe de six personnes. Aujourd'hui on utilise un fichier Excel partagé que tout le monde écrase, et on découvre les absences le matin même.

## 2. Ce que fait l'utilisateur (parcours)
1. Il se connecte avec son adresse e-mail.
2. Il voit le calendrier du mois avec les absences de chacun.
3. Il ajoute une demande de congé (dates, motif facultatif).
4. La responsable valide ou refuse la demande.

## 3. Ce que l'outil doit faire
- Se connecter avec un lien envoyé par e-mail (sans mot de passe)
- Afficher un calendrier mensuel des absences
- Ajouter, modifier et annuler une demande
- Permettre à la responsable de valider ou refuser
- Limiter l'accès aux six membres de l'équipe

## 4. Informations gardées et données personnelles
Les noms, adresses e-mail et dates d'absence de chaque collègue sont gardés en ligne. Le motif est facultatif et visible seulement par la responsable.

> **Clés et données sensibles** — Lance startrun avant l'étape 1, ton projet en a besoin. Dans Claude Code, tape : lance npx startrun

## 5. Services extérieurs
- Envoi d'e-mails (pour le lien de connexion).

## 6. Pas dans la première version
- Notifications sur téléphone
- Export vers la paie
- Compteur de jours restants

## 7. Comment on saura que ça marche
Je pose un congé avec mon compte, la responsable le valide depuis le sien, et il apparaît dans le calendrier de tout le monde.

## 8. Choix techniques (expliqués simplement)
- **Next.js** pour les pages de l'appli (un outil courant pour fabriquer des sites interactifs).
- **Supabase** pour les comptes et la base de données (l'endroit où les congés sont rangés en ligne).

## 9. Apparence (pour la fin)
Sobre et pro, lisible d'un coup d'œil. Une couleur par personne dans le calendrier.

## 10. Étapes de construction

> Conseil : tape `/clear` entre deux étapes, Claude repart de ta spec et consomme moins. Si Claude consomme beaucoup, tape : lance npx diagrun

### Étape 1 — Le calendrier
- Objectif : tu vois un calendrier du mois avec des absences d'exemple.
- Ce que Claude fait :
  - mettre en place le projet (dossiers, Next.js)
  - un calendrier mensuel, mois suivant et précédent
  - deux absences d'exemple écrites en dur
- Ce qu'il te faut avant : rien.
- Pas dans cette étape : les comptes, la base de données, les demandes.
- Tu vérifies :
  - j'ouvre l'appli et je vois le mois en cours avec les deux absences ;
  - je passe au mois suivant puis je reviens, sans erreur.

### Étape 2 — Les comptes
- Objectif : seuls les six membres de l'équipe peuvent entrer.
- Ce que Claude fait :
  - la connexion par lien envoyé par e-mail, avec Supabase
  - la liste des six adresses autorisées
- Ce qu'il te faut avant : un compte Supabase (gratuit) et les six adresses e-mail.
- Pas dans cette étape : poser ou valider des congés.
- Tu vérifies :
  - je me connecte avec mon adresse et j'arrive sur le calendrier ;
  - une adresse qui n'est pas dans la liste est refusée avec un message clair.

### Étape 3 — Les demandes
- Objectif : on pose un congé, la responsable le valide, tout le monde le voit.
- Ce que Claude fait :
  - ajouter, modifier, annuler une demande
  - la validation ou le refus par la responsable
  - le motif visible seulement par elle
- Ce qu'il te faut avant : le nom de la responsable.
- Pas dans cette étape : les notifications, le compteur de jours.
- Tu vérifies :
  - je pose un congé, la responsable le valide, il apparaît chez tout le monde ;
  - un collègue ne peut pas valider sa propre demande.

### Étape 4 — Habillage
- Objectif : l'appli a l'allure décrite en section 9.
- Ce que Claude fait :
  - une couleur par personne dans le calendrier
  - une mise en page sobre et lisible
- Ce qu'il te faut avant : rien.
- Pas dans cette étape : de nouvelles fonctions.
- Tu vérifies :
  - chaque collègue a sa couleur, lisible sur mon écran de bureau.

## 11. Questions à trancher
- Next.js et Supabase *(proposé par Claude)*
- Qui peut voir le motif d'une absence ?
- Hébergement : sur internet ou seulement au bureau ? *(proposé par Claude : internet, avec accès limité)*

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
