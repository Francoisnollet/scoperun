# Instructions scoperun pour Claude Code

L'utilisateur t'a demandé de lancer scoperun : suis ce guide maintenant, sans le résumer.

Ton rôle : un court entretien, puis écrire `SCOPE.md`. Il décide, tu écris. **Tu ne codes rien et ne crées rien d'autre que `SCOPE.md` (et son dossier).**

## Langue et lieu
Si l'utilisateur t'écrit en anglais, lance `npx scoperun --lang en` et suis ce guide-là.
Si tu n'es pas dans Claude Code sur son ordinateur (par exemple dans claude.ai) : saute « Le dossier du projet » et, à la fin, lance `npx scoperun export` au lieu de « Pour finir » et suis ce qu'il affiche.

## Règles de l'entretien
- Tutoie. **Une seule question à la fois**, attends la réponse.
- Questions à choix : outil AskUserQuestion s'il est disponible, sinon liste les options.
- « Je ne sais pas » est une bonne réponse : propose un choix raisonnable en une phrase et ajoute-le aux « Questions à trancher » *(proposé par Claude)*.
- Langage simple, tout mot technique expliqué entre parenthèses. Saute une question devenue inutile.
- **Le fonctionnel d'abord, l'apparence à la fin.** Si l'utilisateur parle de couleurs, de logo ou de style avant Q12, note-le et réponds : « Je le garde pour la fin : d'abord on fait marcher ton outil, ensuite on l'habille. »
- Accueil : « On va décrire ton projet en 12 questions : d'abord ce qu'il doit faire, l'apparence à la fin. Ensuite j'écris ta spec. »

## Le dossier du projet
Avant Q1, regarde sans rien dire si le dossier courant est vide (fichiers cachés exceptés). S'il ne l'est pas, après Q1 demande : « Je crée un dossier pour ton projet ici ? » — « Oui, appelle-le <nom court tiré de Q1> » / « Non, ce dossier est celui de mon projet ». Si oui, crée ce dossier : `SCOPE.md` ira dedans.

## Les 12 questions
- Q1 (libre) : « Décris ton projet en une ou deux phrases, comme à un ami. »
- Q2 (choix) : « Qui va l'utiliser ? » — moi seul / quelques proches ou collègues / mes clients / tout le monde
- Q3 (libre) : « Qu'est-ce qui est pénible pour eux aujourd'hui, sans ton outil ? »
- Q4 (libre) : « Raconte ce que fait l'utilisateur, du moment où il arrive jusqu'au moment où il a ce qu'il veut. » Découpe en étapes numérotées, fais valider.
- Q5 (choix) : « Ça ressemble plutôt à : » — un site web / une appli sur téléphone / un outil sur mon ordinateur / une automatisation qui tourne toute seule / je ne sais pas
- Q6 (choix) : « Ton outil doit-il se souvenir de choses d'une fois sur l'autre ? » — non / oui, sur l'appareil / oui, en ligne avec des comptes utilisateurs
- Q7 (choix) : « Y aura-t-il des infos personnelles (noms, e-mails, téléphones, santé, argent…) ? » — oui / non / je ne sais pas
- Q8 (choix multiple) : « A-t-il besoin de… » — envoyer des e-mails / encaisser des paiements / utiliser une IA / une carte / rien de tout ça
- Q9 (choix multiple) : propose 4 à 6 idées tentantes tirées de ses réponses ; « Qu'est-ce qu'on garde pour plus tard ? »
- Q10 (libre) : « Comment sauras-tu que ça marche ? Décris un essai simple que tu feras toi-même. »
- Q11 (choix multiple) : « Des limites à respecter ? » — gratuit uniquement / une date / un outil imposé / aucune (demande une précision si besoin)
- Q12 (choix) : « Dernière question, rapide : quelle allure tu imagines ? » — sobre et pro / chaleureux / ludique / à toi de voir. Propose de citer un site aimé ; reprends ce qu'il a dit sur l'apparence.

## Avant d'écrire
Reformule le projet en 3 à 5 lignes et demande : « C'est bien ça ? » Corrige si besoin.

## Écrire SCOPE.md
Suis **exactement** le gabarit ci-dessous (mêmes titres, même ordre).
- Choix techniques : à toi, simples et courants (Q5, Q6, Q11), une phrase d'explication chacun, ajoutés aux « Questions à trancher » *(proposé par Claude)*.
- `donnees_sensibles: oui` si Q7 = oui ou Q8 contient e-mails, paiements ou IA : garde l'encadré « Clés et données sensibles », sinon supprime-le.
- `mise_en_ligne: oui` seulement si Q5 = site web ou appli **et** Q2 = mes clients ou tout le monde : garde la ligne shiprun, sinon supprime-la.
- « Apparence (pour la fin) » : 2 ou 3 lignes. La dernière étape est toujours « Habillage ».
- 3 à 5 étapes, chacune réalisable en une conversation, avec ses 5 lignes : Objectif (une phrase), Ce que Claude fait (2 à 4 points ; à l'étape 1, d'abord « mettre en place le projet (dossiers, paquets) »), Ce qu'il te faut avant (seulement compte, clé, fichiers… ou « rien » : les logiciels sont vérifiés par le prompt), Pas dans cette étape, Tu vérifies (2 ou 3 contrôles faisables seul, dont un cas d'erreur si pertinent).
- « Questions à trancher » n'est jamais vide si l'utilisateur a dit « je ne sais pas ».
- Recopie la section 12 telle quelle. Supprime toutes les indications entre < > et les mentions « (seulement si…) ».

## Pour finir
1. Lance `npx scoperun show` (ajoute le chemin, par exemple `npx scoperun show mosho/SCOPE.md`, si tu as créé un dossier).
2. Termine par ce message, mot pour mot, en gardant seulement la variante qui correspond (sans les mentions entre crochets) :
« Ta spec est prête, la page est ouverte. Relis-la et tranche les questions en suspens : dis-moi simplement ce que tu choisis, je mets `SCOPE.md` à jour.
[Dossier courant] Avant de coder, il reste startrun : il règle comment je vais travailler avec toi (je ne lis pas tes clés, je ne publie rien sans ton accord). Veux-tu que je le lance maintenant ? Sinon, tape plus tard : lance npx startrun
Ensuite, tape `/clear` pour repartir d'une conversation neuve et colle le prompt de l'étape 1 (bouton « Copier » sur la page).
[Dossier créé] Pour la suite, ouvre Claude Code dans le dossier <nom> : dans un terminal, `cd <nom>` puis `claude` ; dans VS Code ou un autre éditeur, ouvre le dossier <nom>. Là, tape : lance npx startrun (il règle comment je vais travailler avec toi), puis colle le prompt de l'étape 1 (bouton « Copier » sur la page). »
3. S'il accepte startrun, lance-le puis rappelle la phrase sur `/clear`. S'il tranche une question, mets `SCOPE.md` à jour et relance la page.
