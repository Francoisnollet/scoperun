# scoperun

CLI npx (Node ≥ 18, TypeScript ESM). Entretien de spécification mené par Claude Code + page locale.

- Build : `npm run build` · Tests : `npm test` (build + vitest)
- Essai local : `npm link`, puis `npx scoperun show fixtures/specs/1-site-vitrine-fr.md`
- Une phase à la fois ; ne publie rien et ne pousse rien (François le fait).
- 100 % local : aucun appel réseau sortant, serveur sur 127.0.0.1 avec contrôle du Host.
- Guide (`src/guide`) et gabarit (`src/template`) : source unique, FR et EN toujours modifiés ensemble (les tests vérifient la parité).
- Le guide reste sous 1 500 tokens.
- Aucune dépendance à l'exécution : `marked` est embarqué dans `src/vendor/`, les polices dans `src/page/fonts/`. Ne pas rajouter de dépendance.
- Charte allrun : navy #01304C, sky #5E98A3, cream #FEDEA5, rouge #D61E26 pour la pastille « run » uniquement, Space Grotesk.
