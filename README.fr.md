# scoperun

[![tests](https://github.com/Francoisnollet/scoperun/actions/workflows/ci.yml/badge.svg)](https://github.com/Francoisnollet/scoperun/actions/workflows/ci.yml) [![npm](https://img.shields.io/npm/v/scoperun)](https://www.npmjs.com/package/scoperun)

**Démarre avec Claude Code en 12 questions, du fonctionnel de ton app jusqu'au design.**

Avant de demander à Claude de coder, prends le temps de dire ce que tu attends de lui.

scoperun mène un court entretien dans Claude Code, écrit ton `SCOPE.md`, puis l'affiche sur une page locale que tu peux télécharger en PDF. Pour ceux qui débutent sur Claude Code et n'ont jamais écrit de spécification.

[English version](README.md)

![La page de la spec](docs/screenshot.png)

## Comment l'utiliser

Dans Claude Code, dans le dossier de ton (nouveau) projet, tape :

```
lance npx scoperun
```

C'est tout. Ensuite, Claude :

1. te pose 12 questions simples, une à la fois : d'abord ce que ton app doit faire, l'apparence à la fin (avec des choix à cliquer quand c'est possible ; « je ne sais pas » est toujours une bonne réponse) ;
2. reformule ton projet et vérifie avec toi ;
3. écrit `SCOPE.md` à la racine de ton projet ;
4. ouvre ta spec sur une page locale, avec **Télécharger en PDF**, **Télécharger SCOPE.md** et un bouton **Copier** pour chaque étape de construction.

Chaque étape tient en 5 lignes : objectif, ce que Claude fait, ce qu'il te faut avant, ce qui n'est pas dans cette étape, et ce que tu vérifies. Un seul prompt sert pour toutes les étapes : tu ouvres une nouvelle conversation, tu le colles, et Claude fait cette étape et rien d'autre.

scoperun n'écrit aucun code. C'est toi qui décides ; Claude construit ensuite, une étape à la fois.

## La famille allrun

**scoperun** (dire ce que tu veux) → **startrun** (régler comment Claude travaille avec toi, avant de coder) → construction étape par étape → **shiprun** (vérifier avant la mise en ligne).
**diagrun** est là si tu as l'impression de brûler tes tokens.

- [startrun](https://github.com/Francoisnollet/startrun) · [shiprun](https://github.com/Francoisnollet/shiprun) · [diagrun](https://github.com/Francoisnollet/diagrun)

## Commandes

| Commande | Effet |
|---|---|
| `npx scoperun` | Affiche le guide d'entretien pour Claude Code. Dans un terminal classique, t'indique de le lancer depuis Claude Code. |
| `npx scoperun --lang fr\|en` | Langue du guide (par défaut : celle de ton ordinateur). |
| `npx scoperun show [fichier]` | Ouvre la page de la spec (par défaut : `SCOPE.md`). |
| `npx scoperun --guide` | Affiche le guide même dans un terminal. |
| `npx scoperun --file` | Écrit le guide dans `.scoperun/guide.md` au lieu de l'afficher. |

## Confidentialité

100 % local. La page est servie uniquement sur `127.0.0.1`, vérifie l'en-tête `Host` (protection contre le DNS rebinding), ne lit que ton fichier de spec, ne fait aucun appel sortant et s'arrête toute seule quand tu fermes l'onglet.

Construit avec Claude Code. Licence MIT.
