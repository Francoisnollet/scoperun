# scoperun — Spécifications (V1)

> **Démarre avec Claude Code en 12 questions, du fonctionnel de ton app jusqu'au design.**
> *Start with Claude Code in 12 questions, from what your app does to how it looks.*
>
> Positionnement : **avant de demander à Claude de coder, prends le temps de dire ce que tu attends de lui.**
> scoperun mène un court entretien dans Claude Code, écrit `SCOPE.md`, puis l'affiche sur une page locale aux couleurs d'allrun, à télécharger et à garder.

---

## 0. Contexte et objectifs

### Pour qui
- Le même public que startrun : quelqu'un qui débarque sur Claude Code, a une idée d'appli ou d'outil, et tape « fais-moi une appli qui… » sans savoir ce qu'est une spécification.
- **Projet neuf uniquement en V1** : scoperun ne lit pas de code existant.
- **Français et anglais dès la V1.**

### Pourquoi
- Une demande floue donne un code qui part dans tous les sens, des allers-retours et des tokens brûlés. Une spec claire, c'est aussi de la prévention côté tokens.
- Les débutants accordent souvent, à tort, plus d'importance au design qu'au fonctionnel. scoperun remet l'ordre : **d'abord ce que l'outil doit faire, l'apparence à la fin** (question 12, dernière étape « Habillage »).
- Les outils existants (GitHub Spec Kit, Superpowers, BMAD…) visent des développeurs : beaucoup de commandes et beaucoup de vocabulaire. scoperun est la porte d'entrée simple pour ceux qui n'en sont pas là.

### Double objectif
1. **Outil open source de la famille allrun** (lignée diagrun, startrun, shiprun) : `npx scoperun`, sans compte, 100 % local.
2. **Porte d'entrée allrun**, discrète : pied de page de la page locale + mention en bas de chaque page du PDF (§5.2). Pas d'encart commercial.

### Place dans le parcours
**scoperun** (dire ce qu'on veut) → **startrun** (régler comment Claude travaille avec toi, avant de coder) → construction étape par étape → **shiprun** (vérifier avant la mise en ligne).
**diagrun** n'est pas une étape : c'est le recours si la consommation de tokens s'emballe.

### Ce que l'utilisateur doit ressentir
À la fin, il tient **un vrai document** : son projet, décrit proprement, à son nom, daté, téléchargeable. Il a l'impression de maîtriser quelque chose avant même qu'une ligne de code existe. C'est lui le décideur (le PO), Claude construit.

### Ton et langue
- **Français : tutoiement** partout (entretien, `SCOPE.md`, page). **Anglais** : ton direct et simple, même niveau de langage.
- La langue de l'entretien, de `SCOPE.md` et de la page est la même (§3.1).

---

## 1. Parcours utilisateur (une seule phrase à taper)

1. Dans Claude Code, l'utilisateur tape : **« lance npx scoperun »** (ou *« run npx scoperun »*).
2. Claude exécute `npx scoperun`. La commande **n'installe rien** : elle affiche le guide d'entretien (§3) suivi du gabarit (§4), dans la langue du système (§3.1).
3. Claude lit le guide et **mène l'entretien** : 12 questions, une à la fois, avec des choix cliquables quand c'est possible.
4. Claude reformule le projet en quelques lignes et demande « c'est bien ça ? ».
5. Claude écrit `SCOPE.md` **à la racine du projet** en suivant le gabarit (§4).
6. Claude lance `npx scoperun show`. **La page locale s'ouvre** (§5) : spec mise en forme, parcours, questions à trancher, boutons Télécharger, et un bouton Copier pour le prompt de chaque étape. La commande rend la main tout de suite (le serveur tourne en arrière-plan), pour que Claude Code ne reste pas bloqué.
7. Claude conclut **toujours** par :
   > FR : « Relis ta spec et tranche les questions en suspens. Ensuite, lance startrun : il règle comment je vais travailler avec toi (je ne lis pas tes clés, je ne publie rien sans ton accord). Puis ouvre une nouvelle conversation et colle le prompt de l'étape 1 (bouton « Copier » sur la page). »
   > EN : "Read your spec and settle the open questions. Then run startrun: it sets how I'll work with you (I won't read your keys, I won't publish anything without your OK). Then open a new conversation and paste the step 1 prompt ("Copy" button on the page)."

   **Claude ne code rien pendant scoperun.**

### Si l'utilisateur lance `npx scoperun` lui-même dans un terminal
scoperun détecte un terminal interactif (TTY) et affiche un message humain à la place du guide :
> FR : « scoperun se lance depuis Claude Code. Ouvre Claude Code dans ce dossier et tape : lance npx scoperun »
> EN : "scoperun runs from Claude Code. Open Claude Code in this folder and type: run npx scoperun"

---

## 2. Commandes

| Commande | Effet |
|---|---|
| `npx scoperun` | Sans TTY (lancé par Claude) : affiche le guide + le gabarit. Avec TTY : affiche le message humain ci-dessus. |
| `npx scoperun --lang fr\|en` | Force la langue du guide. |
| `npx scoperun show [chemin]` | Ouvre la page locale sur `SCOPE.md` (ou le chemin donné). La langue de la page suit le champ `langue` de la spec. |
| `npx scoperun --guide` | Force l'affichage du guide (debug). |
| `npx scoperun --file` | **Plan B** : écrit le guide dans `.scoperun/guide.md` et n'affiche qu'une ligne « Lis .scoperun/guide.md et suis-le maintenant. » |
| `npx scoperun --version` / `--help` | Version / aide. |

**Plan B (à décider après le test réel)** : si Claude Code ne suit pas fidèlement un guide reçu en sortie de commande, on fait de `--file` le comportement par défaut. La phrase tapée par l'utilisateur ne change pas.

---

## 3. Le guide d'entretien (ce que scoperun affiche pour Claude)

Deux versions, `guide.fr.md` et `guide.en.md`, de contenu identique. Chacune reste < 1 500 tokens (lignée diagrun) et commence par :
> « Instructions scoperun pour Claude Code. L'utilisateur t'a demandé de lancer scoperun : suis ce guide maintenant, sans le résumer. »

### 3.1 Langue
- **Langue par défaut du guide** : celle du système (`LC_ALL` / `LC_MESSAGES` / `LANG`, sinon `Intl`) : `fr*` → français, sinon anglais.
- **Règle dans le guide** : si l'utilisateur écrit dans l'autre langue que celle du guide reçu, Claude relance `npx scoperun --lang <langue>` et suit ce guide-là.
- `SCOPE.md` est écrit dans la langue de l'entretien ; le champ `langue` de l'en-tête l'indique.

### 3.2 Règles de l'entretien
- **Français : tutoiement.**
- Phrase d'accueil : « On va décrire ton projet ensemble en 12 questions : d'abord ce qu'il doit faire, l'apparence à la fin. Ensuite j'écris ta spec. »
- **Une question à la fois.** Jamais de liste de questions d'un coup.
- **Choix cliquables** (outil AskUserQuestion de Claude Code) dès que la réponse s'y prête ; texte libre sinon.
- **« Je ne sais pas » est toujours une réponse acceptée** : Claude propose alors un choix raisonnable, le dit en une phrase, et l'inscrit dans « Questions à trancher » avec la mention *proposé par Claude*.
- **Le fonctionnel d'abord, l'apparence à la fin** : si l'utilisateur parle de couleurs, de logo ou de style avant Q12, Claude le note et répond : « Je le garde pour la fin : d'abord on fait marcher ton outil, ensuite on l'habille. »
- **Langage simple** : aucun mot technique sans explication entre parenthèses.
- **12 questions** (validées). Si une réponse rend une question inutile, la sauter.
- **Pas de code, pas de fichier** autre que `SCOPE.md` pendant scoperun.
- Reformuler avant d'écrire, et corriger si l'utilisateur dit non.

### 3.3 Les 12 questions (ordre par défaut)

Formulations françaises ci-dessous ; `guide.en.md` en donne l'équivalent anglais.

| # | Bloc | Question (formulation simple) | Type |
|---|---|---|---|
| Q1 | L'idée | « Décris ton projet en une ou deux phrases, comme à un ami. » | libre |
| Q2 | Pour qui | « Qui va l'utiliser ? » — moi seul / quelques proches ou collègues / mes clients / tout le monde | choix |
| Q3 | Le problème | « Qu'est-ce que ça change pour eux ? Qu'est-ce qui est pénible aujourd'hui sans ton outil ? » | libre |
| Q4 | Le parcours | « Raconte ce que fait l'utilisateur, du moment où il arrive jusqu'au moment où il a ce qu'il veut. » → Claude le découpe en étapes numérotées et fait valider | libre + validation |
| Q5 | La forme | « Ça ressemble plutôt à : » — un site web / une appli sur téléphone / un outil sur mon ordinateur / une automatisation qui tourne toute seule / je ne sais pas | choix |
| Q6 | Les informations | « Ton outil doit-il se souvenir de choses d'une fois sur l'autre ? » — non / oui, sur l'appareil / oui, en ligne avec des comptes utilisateurs | choix |
| Q7 | Données personnelles | « Y aura-t-il des infos personnelles (noms, e-mails, téléphones, santé, argent…) ? » — oui / non / je ne sais pas | choix |
| Q8 | Services extérieurs | « A-t-il besoin de… » — envoyer des e-mails / encaisser des paiements / utiliser une IA / une carte / rien de tout ça | choix multiple |
| Q9 | Pas maintenant | Claude propose 4–6 idées tentantes tirées des réponses ; « Qu'est-ce qu'on garde pour plus tard ? » | choix multiple |
| Q10 | Réussite | « Comment sauras-tu que ça marche ? Décris un essai simple que tu feras toi-même. » | libre |
| Q11 | Contraintes | « Des limites à respecter ? » — gratuit uniquement / une date / un outil imposé / aucune | choix multiple + précision |
| Q12 | L'allure | « Dernière question, rapide : quelle allure tu imagines ? » — sobre et pro / chaleureux / ludique / à toi de voir ; possibilité de citer un site aimé ; Claude reprend ce qui a été dit sur l'apparence en route | choix |

### 3.4 Règles conditionnelles (renvois vers la famille allrun)
- **startrun** : recommandé **dans tous les cas** dans la conclusion (§1, étape 7), parce qu'il règle aussi la façon dont Claude interagit avec l'utilisateur. Si Q7 = oui ou Q8 contient paiement / IA / e-mails, la spec ajoute en plus un encadré **« Clés et données sensibles »** : « lance startrun avant l'étape 1, ton projet en a besoin ».
- **shiprun** : seulement si le projet sera mis en ligne pour d'autres (Q5 = site web ou appli **et** Q2 = mes clients ou tout le monde). La dernière étape de construction se termine alors par « Avant de mettre en ligne : lance shiprun ». Sinon, aucune mention.
- **diagrun** : toujours une ligne en tête des étapes de construction.

### 3.5 Choix techniques
L'utilisateur n'a pas à les faire. Claude choisit une technique simple et courante adaptée à Q5, Q6 et Q11, l'écrit dans la spec **avec une phrase d'explication en langage courant**, et l'ajoute aux questions à trancher (*proposé par Claude*).

### 3.6 Étapes de construction
- 3 à 5 étapes, « Habillage » comprise, chacune réalisable en une conversation.
- Chaque étape a **5 lignes fixes** :
  - **Objectif** : ce qui marche à la fin de l'étape, en une phrase ;
  - **Ce que Claude fait** : 2 à 4 points concrets ; à l'étape 1, le premier est toujours « mettre en place le projet (dossiers, paquets) » ;
  - **Ce qu'il te faut avant** : seulement ce que Claude ne peut pas faire seul (compte, clé, fichiers… ou « rien ») ; l'utilisateur rassemble tout avant de lancer l'étape, au lieu d'être bloqué en route. Les logiciels (Node.js, Python…) n'y figurent pas : ils sont vérifiés par le prompt (§3.7) ;
  - **Pas dans cette étape** : une barrière explicite pour Claude Code ;
  - **Tu vérifies** : 2 ou 3 contrôles qu'un débutant fait seul, dont un cas où ça doit mal se passer proprement quand c'est pertinent.

### 3.7 Prompt réutilisable
La section 12 contient **un seul prompt, le même pour toutes les étapes**, où seul le numéro change (`[N]`). Il est fixe dans le gabarit ; Claude le recopie tel quel :

```text
Lis SCOPE.md en entier. Fais uniquement l'étape [N], rien d'autre.
Avant de commencer, vérifie que les logiciels nécessaires sont installés (commande de version).
S'il en manque un, explique-moi simplement comment l'installer et attends que ce soit fait.
Respecte la ligne « Pas dans cette étape ».
Si une chose de « Ce qu'il te faut avant » manque, demande-la-moi avant de commencer.
Garde une apparence simple tant qu'on n'est pas à l'étape « Habillage ».
À la fin, montre-moi comment faire les vérifications de « Tu vérifies ».
```

**Vérification des logiciels** : au début de chaque étape, Claude vérifie avec une commande de version (`node --version`, `python --version`…) que les logiciels nécessaires sont installés. S'il en manque un, il explique comment l'installer (lien officiel) et attend : l'installation de ces logiciels demande souvent des droits d'administrateur, c'est donc l'utilisateur qui la fait. Les paquets du projet, eux, sont installés par Claude pendant l'étape. La vérification a lieu au lancement des étapes et non pendant scoperun, parce que les choix techniques ne sont validés qu'après.

Le débutant sait toujours quoi taper, de la première à la dernière étape ; chaque nouvelle conversation repart de la spec ; la spec sert pendant toute la construction, pas seulement au démarrage.

### 3.8 Apparence
- Section « Apparence (pour la fin) » de 2 ou 3 lignes : réponse à Q12 + ce qui a été dit en route.
- **La dernière étape de construction est toujours « Habillage »** ; avant elle, l'apparence reste simple.
- Le prompt réutilisable demande de garder une apparence simple tant qu'on n'est pas à l'étape « Habillage », sinon Claude Code passe du temps sur le style dès le départ.

---

## 4. Gabarit de `SCOPE.md`

- Emplacement : **`SCOPE.md` à la racine du projet**. Un dossier `docs/` pourra venir en V2 quand il y aura plusieurs specs.
- Deux gabarits, `spec.fr.md` et `spec.en.md`, avec des titres **fixes** et **12 sections numérotées** (la page repère la 11 = questions à trancher et la 12 = prompt). `{{date}}` et `{{version}}` sont remplis par la commande.

Gabarit français :

```markdown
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
## 3. Ce que l'outil doit faire
- [ ] <une ligne par fonction, vérifiable>
## 4. Informations gardées et données personnelles
> **Clés et données sensibles** — Lance startrun avant l'étape 1, ton projet en a besoin. (seulement si donnees_sensibles: oui)
## 5. Services extérieurs
## 6. Pas dans la première version
## 7. Comment on saura que ça marche
## 8. Choix techniques (expliqués simplement)
## 9. Apparence (pour la fin)
## 10. Étapes de construction
> Une étape par conversation. Si Claude consomme beaucoup, lance diagrun.
### Étape 1 — <titre>
- Objectif : <ce qui marche à la fin de l'étape, en une phrase>
- Ce que Claude fait :
  - mettre en place le projet (dossiers, paquets)
  - <1 à 3 autres points concrets>
- Ce qu'il te faut avant : <compte, clé, photos… ou « rien »>
- Pas dans cette étape : <ce qui vient plus tard>
- Tu vérifies :
  - <ce que tu fais et ce que tu vois>
  - <un cas où ça doit mal se passer proprement>
### Étape N — Habillage
- Objectif : ton outil a l'allure décrite en section 9.
- (mêmes 5 lignes)
- Avant de mettre en ligne : lance shiprun. (seulement si mise_en_ligne: oui)
## 11. Questions à trancher
- [ ] … *(proposé par Claude)*
## 12. Prompt pour chaque étape
Ouvre une nouvelle conversation, colle ce prompt et remplace [N] par le numéro de l'étape.
<prompt fixe du §3.7>
```

Le gabarit anglais reprend la même structure (clés YAML identiques, en français ; valeurs `oui|non` ou `yes|no`).

Règles du gabarit :
- 3 à 5 étapes de construction, « Habillage » comprise, chacune avec ses 5 lignes (§3.6).
- La section 12 est recopiée telle quelle depuis le gabarit (§3.7).
- Section 11 jamais vide si l'utilisateur a répondu « je ne sais pas ».
- Toutes les indications entre < > et les mentions « (seulement si…) » sont supprimées.

---

## 5. La page locale

### 5.1 Fonctionnement
- `npx scoperun show` démarre un serveur **détaché** sur `127.0.0.1` (port libre), ouvre le navigateur, affiche l'adresse et rend la main.
- Le serveur s'arrête quand l'onglet est fermé (signal `pagehide`, annulé par un rechargement) ou après 3 minutes sans signe de vie de la page.
- **Sécurité** : écoute uniquement sur `127.0.0.1`, vérification de l'en-tête `Host` contre le DNS rebinding (leçon de la PR reçue sur startrun), Content-Security-Policy stricte, HTML brut de la spec affiché comme texte (jamais exécuté), lecture seule du fichier désigné, aucun appel réseau sortant.
- **Aucune dépendance** à l'exécution, comme startrun et shiprun : `marked` (licence MIT) est embarqué dans `src/vendor/`, les polices Space Grotesk et Space Mono (licence OFL) dans `src/page/fonts/`. Aucun CDN, aucun appel réseau.
- **Essai avant publication sans rien installer** : depuis une copie locale, le guide indique à Claude la commande exacte `node "<chemin>/bin/scoperun.js"` au lieu de `npx scoperun` (qui ne trouverait pas un paquet pas encore publié).
- Le Markdown brut est embarqué dans la page : « Télécharger SCOPE.md » et « Copier » marchent même si le serveur s'est arrêté.
- **Textes de l'interface** dans `src/page/i18n/fr.json` et `en.json`, choisis selon le champ `langue` de la spec.

### 5.2 Ce qu'on voit
1. **Couverture** (texte blanc sur bleu ciel) : nom du projet, idée en une phrase, date, « Cadré avec » + logo scoperun.
   **Logo** (système de la piste retenue, comme all**run**, act**run**, flow**run**) : « scope » en Space Mono gras navy + pilule rouge « run » en Space Grotesk gras blanc (vérifié sur le logo allrun de la piste : le mot en Space Mono, « run » en Space Grotesk). Présent dans la barre du haut, sur la couverture (donc en page 1 du PDF) et en pied de page. Favicon : carré rouge arrondi « run » avec ombre navy décalée.
2. **Bandeau « Ton parcours »** : scoperun (fait ✓) → startrun (avant de coder) → construction (étape par étape) → shiprun (avant la mise en ligne, seulement si `mise_en_ligne: oui`). Ligne « En cas de besoin » vers diagrun. Chaque outil renvoie vers son dépôt GitHub.
3. **La spec**, sections numérotées, sommaire cliquable sur le côté (repliable en haut sur mobile).
4. **Questions à trancher** mises en avant dans un encadré (cases à cocher visuelles, non enregistrées en V1).
5. **Étapes de construction** : chaque étape dans un bloc, ses 5 libellés en gras, et un bouton **« Copier le prompt de l'étape N »** qui copie le prompt avec le bon numéro. Un message rappelle de le coller dans une nouvelle conversation. La section 12 affiche le prompt avec `[N]` et une rangée de boutons Étape 1, 2, 3…
6. **Barre d'actions** (fixe sur ordinateur, en haut sur mobile) : **Télécharger en PDF** (`window.print()` + feuille d'impression dédiée), **Télécharger SCOPE.md**, **Copier le prompt de l'étape** + sélecteur d'étape.
7. **Pied de page (écran)** : version, « 100 % local », lien GitHub, « Tu veux qu'on t'aide à construire ? → allrun » (lien `https://allrun.be`, défini à un seul endroit dans `src/spec/render.ts`).
8. **Pied de page (PDF)** : en bas de chaque page, « Cadré avec scoperun · allrun » + « Page n / N », via les boîtes de marge `@page` (vérifié avec le moteur de Chrome ; à confirmer dans Chrome et Edge sous Windows).

### 5.3 Charte allrun
Navy `#01304C`, sky `#5E98A3`, cream `#FEDEA5`, rouge `#D61E26` **pour la pilule « run » uniquement**, Space Grotesk pour les textes et pour « run » dans la pilule, Space Mono gras pour le mot devant « run » (embarquée dans `src/page/fonts/`), ombres pleines décalées. Contrastes vérifiés : le texte navy sur sky (4,25:1) n'est utilisé qu'en grand et en gras ; le titre blanc sur sky est en très grand avec ombre navy.

---

## 6. Arborescence

```
scoperun/
  SCOPE.md  CLAUDE.md  README.md  README.fr.md  LICENSE
  bin/scoperun.js            -- point d'entrée npx
  src/
    paths.ts                -- racine du paquet, version
    cli/                    -- index (arguments), lang, guide, show (serveur détaché)
    spec/                   -- parse (en-tête), render (page)
    server/                 -- server, host (garde DNS rebinding), open (navigateur)
    guide/guide.{fr,en}.md  -- guide d'entretien, source unique
    template/spec.{fr,en}.md
    page/                   -- page.html, page.css, page.js, i18n/
  fixtures/specs/           -- 3 SCOPE.md d'exemple
  tests/                    -- vitest : cli, render, server
  docs/                     -- capture d'écran, PDF d'exemple
```

---

## 7. Phases

### Phases 0 à 2 — faites (2026-12-11, construites dans le chat)
- Socle Node + TypeScript, guides et gabarits FR/EN, CLI (TTY, langue, plan B `--file`), page locale, PDF, 3 exemples, 44 tests, aucune dépendance à l'exécution.
- 2026-12-12 : étapes en 5 lignes, prompt réutilisable, bouton de copie par étape ; mise en place du projet à l'étape 1 et vérification des logiciels en début d'étape.
- Exemples : (1) **FR** site vitrine mis en ligne pour des clients → shiprun + encadré startrun ; (2) **FR** appli d'équipe avec comptes → encadré startrun, pas de shiprun ; (3) **EN** outil perso avec IA → encadré startrun, pas de shiprun.

### Phase 3 — test réel (François)
- Rien à installer : dézipper, puis dans un dossier vide, Claude Code : « lance node "<chemin>\scoperun\bin\scoperun.js" » (comme pour startrun). `npm install` + `npm test` restent possibles pour lancer les tests ; GitHub les lance de toute façon à chaque push.
- Ce qu'on vérifie dans l'entretien : Vérifier : une question à la fois, tutoiement, choix cliquables, parking de l'apparence avant Q12, règles §3.4, `SCOPE.md` au bon gabarit, page ouverte, phrase de conclusion.
- Refaire en anglais : Claude doit relancer avec `--lang en`.
- PDF dans Chrome et Edge sous Windows.
- Si Claude résume le guide au lieu de le suivre → `--file` par défaut.

### Phase 4 — Publication
- Dépôt GitHub `Francoisnollet/scoperun`, npm `scoperun` (libre au 2026-12-12), Release GitHub. Liens croisés dans les README de startrun, shiprun et diagrun.
- Accroche de l'annonce : « Démarre avec Claude Code en 12 questions, du fonctionnel de ton app jusqu'au design. »

---

## 8. Hors périmètre V1 → V2
- Projets existants (lire le code pour adapter la spec).
- Plusieurs specs par projet (dossier `docs/`, une spec par fonctionnalité).
- Trancher les questions directement sur la page (enregistrées dans `SCOPE.md`).
- Lien avec memorun : la spec comme mémoire de projet qui survit aux sessions.
- Suivi : cocher les étapes de construction au fur et à mesure.
- Détecter si startrun est déjà en place dans le dossier et afficher « fait » dans le bandeau.

---

## 9. Décisions (PO : François, 2026-12-11)

- Fonctionnement : l'utilisateur tape « lance npx scoperun » dans Claude Code ; la commande affiche le guide, Claude mène l'entretien.
- Projet neuf uniquement en V1.
- Positionnement : « Avant de demander à Claude de coder, prends le temps de dire ce que tu attends de lui. »
- Accroche : « Démarre avec Claude Code en 12 questions, du fonctionnel de ton app jusqu'au design. »
- Page finale locale aux couleurs d'allrun, document téléchargeable.
- Tutoiement (en français). Anglais dès la V1.
- **12 questions** : les 11 validées + Q12 sur l'allure, posée en dernier ; l'apparence évoquée avant est mise de côté jusqu'à la fin ; dernière étape de construction « Habillage ».
- Ordre du parcours : scoperun → startrun → construction → shiprun ; diagrun en recours.
- startrun recommandé dans tous les cas (il règle aussi l'interaction entre Claude et l'utilisateur).
- `SCOPE.md` à la racine du projet.
- **Étapes en 5 lignes** (Objectif, Ce que Claude fait, Ce qu'il te faut avant, Pas dans cette étape, Tu vérifies) et **prompt réutilisable** pour toutes les étapes, avec un bouton de copie par étape (2026-12-12).
- scoperun ne crée que `SCOPE.md` ; **l'étape 1 commence toujours par la mise en place du projet**, et **le prompt fait vérifier les logiciels nécessaires au début de chaque étape** (2026-12-12).
- allrun : pied de page de la page + mention discrète en bas de chaque page du PDF, sans encart.
- **Nom : scoperun** (2026-12-12). « specrun » est pris sur npm (serveur MCP OpenAPI, v1.7.0) ; « easyrun » aussi. scoperun est libre et nomme l'action : cadrer le périmètre avant de coder. Le fichier produit s'appelle **`SCOPE.md`** ; la couverture et le PDF disent « Cadré avec scoperun ».
