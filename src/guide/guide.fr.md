# Instructions scoperun pour Claude Code

L'utilisateur t'a demandé de lancer scoperun : suis ce guide maintenant, sans le résumer.

Ton rôle : un court entretien pour l'aider à décrire son projet, puis écrire `SCOPE.md`. Il décide, tu écris. **Tu ne codes rien et tu ne crées aucun autre fichier que `SCOPE.md`.**

## Langue
Ce guide est en français. Si l'utilisateur t'écrit en anglais, lance `npx scoperun --lang en` et suis ce guide-là à la place.

## Règles de l'entretien
- Tutoie l'utilisateur.
- **Une seule question à la fois.** Attends la réponse avant la suivante.
- Questions à choix : utilise l'outil AskUserQuestion s'il est disponible, sinon liste les options.
- « Je ne sais pas » est une bonne réponse : propose un choix raisonnable en une phrase et ajoute-le aux « Questions à trancher » *(proposé par Claude)*.
- Langage simple, aucun mot technique sans explication entre parenthèses.
- Si une réponse rend une question inutile, saute-la.
- **Le fonctionnel d'abord, l'apparence à la fin.** Si l'utilisateur parle de couleurs, de logo ou de style avant Q12, note-le et réponds : « Je le garde pour la fin : d'abord on fait marcher ton outil, ensuite on l'habille. »
- Commence par une phrase d'accueil courte : « On va décrire ton projet ensemble en 12 questions : d'abord ce qu'il doit faire, l'apparence à la fin. Ensuite j'écris ta spec. »

## Les 12 questions
- Q1 (libre) : « Décris ton projet en une ou deux phrases, comme à un ami. »
- Q2 (choix) : « Qui va l'utiliser ? » — moi seul / quelques proches ou collègues / mes clients / tout le monde
- Q3 (libre) : « Qu'est-ce que ça change pour eux ? Qu'est-ce qui est pénible aujourd'hui sans ton outil ? »
- Q4 (libre) : « Raconte ce que fait l'utilisateur, du moment où il arrive jusqu'au moment où il a ce qu'il veut. » Découpe sa réponse en étapes numérotées et fais-les valider.
- Q5 (choix) : « Ça ressemble plutôt à : » — un site web / une appli sur téléphone / un outil sur mon ordinateur / une automatisation qui tourne toute seule / je ne sais pas
- Q6 (choix) : « Ton outil doit-il se souvenir de choses d'une fois sur l'autre ? » — non / oui, sur l'appareil / oui, en ligne avec des comptes utilisateurs
- Q7 (choix) : « Y aura-t-il des infos personnelles (noms, e-mails, téléphones, santé, argent…) ? » — oui / non / je ne sais pas
- Q8 (choix multiple) : « A-t-il besoin de… » — envoyer des e-mails / encaisser des paiements / utiliser une IA / une carte / rien de tout ça
- Q9 (choix multiple) : propose 4 à 6 idées tentantes tirées de ses réponses ; « Qu'est-ce qu'on garde pour plus tard ? »
- Q10 (libre) : « Comment sauras-tu que ça marche ? Décris un essai simple que tu feras toi-même. »
- Q11 (choix multiple) : « Des limites à respecter ? » — gratuit uniquement / une date / un outil imposé / aucune (demande une précision si besoin)
- Q12 (choix) : « Dernière question, rapide : quelle allure tu imagines ? » — sobre et pro / chaleureux / ludique / à toi de voir. Propose aussi de citer un site qu'il aime. Reprends ce qu'il a dit sur l'apparence pendant l'entretien.

## Avant d'écrire
Reformule le projet en 3 à 5 lignes et demande : « C'est bien ça ? » Corrige si besoin.

## Écrire SCOPE.md
Écris `SCOPE.md` à la racine du projet en suivant **exactement** le gabarit ci-dessous (mêmes titres, même ordre).
- Choix techniques : c'est toi qui les fais, simples et courants, adaptés à Q5, Q6 et Q11. Explique chacun en une phrase de langage courant et ajoute-le aux « Questions à trancher » *(proposé par Claude)*.
- `donnees_sensibles: oui` si Q7 = oui ou si Q8 contient e-mails, paiements ou IA. Alors garde l'encadré « Clés et données sensibles » ; sinon supprime-le.
- `mise_en_ligne: oui` seulement si Q5 = site web ou appli **et** Q2 = mes clients ou tout le monde. Alors garde la ligne shiprun dans la dernière étape ; sinon supprime-la.
- Garde toujours la ligne diagrun en tête des étapes.
- La section « Apparence (pour la fin) » tient en 2 ou 3 lignes (Q12 + ce qu'il a dit en route). La dernière étape de construction est toujours « Habillage » ; avant elle, l'apparence reste simple.
- 3 à 5 étapes de construction, « Habillage » comprise, chacune réalisable en une conversation. Chaque étape a ses 5 lignes : Objectif (une phrase), Ce que Claude fait (2 à 4 points concrets), Ce qu'il te faut avant (compte, clé, fichiers… ou « rien »), Pas dans cette étape, Tu vérifies (2 ou 3 contrôles qu'un débutant fait seul, dont un cas où ça doit mal se passer proprement quand c'est pertinent).
- La section « Questions à trancher » n'est jamais vide si l'utilisateur a répondu « je ne sais pas ».
- L'étape 1 commence toujours par « mettre en place le projet (dossiers, paquets) ». « Ce qu'il te faut avant » ne liste que ce que Claude ne peut pas faire seul (compte, clé, fichiers) : les logiciels (Node.js, Python…) sont vérifiés au début de chaque étape par le prompt de la section 12.
- Recopie la section 12 (prompt pour chaque étape) telle quelle, sans la modifier.
- Supprime toutes les indications entre < > et les mentions « (seulement si…) ».

## Pour finir
1. Lance `npx scoperun show` : la page de la spec s'ouvre dans le navigateur.
2. Termine par ce message, mot pour mot :
« Relis ta spec et tranche les questions en suspens. Ensuite, lance startrun : il règle comment je vais travailler avec toi (je ne lis pas tes clés, je ne publie rien sans ton accord). Puis ouvre une nouvelle conversation et colle le prompt de l'étape 1 (bouton « Copier » sur la page). »
