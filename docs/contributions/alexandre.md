# Contribution de Alexandre

> Les listes de tickets, pull requests et commits viennent de l'historique git. Les quatre sections suivantes sont mon bilan personnel.

**Rôles au Lab 1** : C

## Tickets

> Attribution vérifiée sur l'historique git : auteur de chaque commit et de chaque fichier ajouté. Les issues n'ont pas d'assigné.

- [#4](https://github.com/xaviersanc/resa/issues/4) conteneurisation (Dockerfile, `.dockerignore`, docker-compose)
- [#7](https://github.com/xaviersanc/resa/issues/7) commits conventionnels : configuration commitlint et section « Contribuer » du README, en complément du hook `commit-msg` ajouté par Xavier
- [#8](https://github.com/xaviersanc/resa/issues/8) ESLint, Prettier, lint-staged
- [#11](https://github.com/xaviersanc/resa/issues/11) injection SQL dans la recherche
- [#12](https://github.com/xaviersanc/resa/issues/12) XSS sur les titres de réservation
- [#13](https://github.com/xaviersanc/resa/issues/13) durcissement HTTP (helmet, CORS, erreurs)
- [#14](https://github.com/xaviersanc/resa/issues/14) correction de `overlaps()` et tests Jest (le commit « fix(#14) » de Xavier porte en réalité la validation du #15)
- [#16](https://github.com/xaviersanc/resa/issues/16) accessibilité de l'interface
- [#17](https://github.com/xaviersanc/resa/issues/17) interface adaptée au mobile
- [#18](https://github.com/xaviersanc/resa/issues/18), [#19](https://github.com/xaviersanc/resa/issues/19), [#20](https://github.com/xaviersanc/resa/issues/20) documents agile, release, notes de contribution

## Pull requests

- [#22](https://github.com/xaviersanc/resa/pull/22) Alex (Lab 1)
- [#26](https://github.com/xaviersanc/resa/pull/26) Sécurité : injection SQL, XSS, durcissement HTTP
- [#27](https://github.com/xaviersanc/resa/pull/27) validation des entrées (correction du chevauchement, tests Jest)

## Commits

- `c775e0e` fix(front): interface responsive et accessible (tickets 16 et 17)
- `4771161` docs(backlog): marque le ticket 15 comme terminé
- `3e1bcd5` fix(bookings): détecte une réservation qui englobe un créneau existant (ticket 14)
- `9e29902` feat(http): durcit les en-têtes et la gestion des erreurs (ticket 13)
- `c78ce8e` fix(front): affiche les données utilisateur comme du texte (ticket 12)
- `be85779` fix(bookings): paramètre la requête de recherche (ticket 11)
- `dfdd995` style: formate les fichiers restants avec prettier
- `312ad5a` docs: marque le ticket 8 comme terminé
- `0d590fd` feat: ajoute eslint, prettier et lint-staged (ticket 8)
- `f8f6e95` docs: marque le ticket 7 comme terminé
- `eaed835` feat: ajoute commitlint et husky (ticket 7)
- `fb68b33` validation du ticket 4
- `14442d0` fix: réparation des diffeérents fichiers docker
- `a183be2` suppression du fichier dockerfile
- `2f9bf35` ajout de .dockerignore et fix du nom de Dockerfile
- `c307601` Role C, étape 1, ajout de dockerfile

## Contexte et objectifs

Résa est une application web de réservation des salles du campus (Node.js, Express, PostgreSQL), développée en binôme avec Xavier pendant les Labs 1 et 2. Il fallait la rendre reproductible, corriger ses failles et la publier en version 1.0.0, ce qui a été fait le 18/12/2026.

Au Lab 1 j'ai tenu le rôle C. J'ai ensuite pris les tickets de sécurité (11, 12, 13), le ticket 8 et une partie du 7, le correctif de chevauchement avec ses tests (14), l'interface (16, 17) et les documents de fin de projet (18, 19, 20).

## Réalisations et choix techniques

- **Conteneurisation (#4)** : un `Dockerfile` avec utilisateur non-root et dépendances de production seulement, un `.dockerignore`, et un `docker-compose.yml` avec PostgreSQL 17, un volume nommé et `db/init.sql` exécuté au premier démarrage.
- **Qualité (#7, #8)** : j'ai ajouté la configuration commitlint et la section « Contribuer » du README, sur le hook `commit-msg` que Xavier avait posé. ESLint, Prettier et lint-staged tournent au `pre-commit` sur les seuls fichiers indexés.
- **Sécurité (#11, #12, #13)** : la recherche utilise une requête paramétrée contre l'injection SQL. Les titres sont affichés avec `textContent` au lieu de `innerHTML`, ce qui supprime la XSS. Côté HTTP, helmet pose une Content-Security-Policy, CORS est limité à l'origine de l'application et les erreurs 500 ne renvoient plus la pile d'appels.
- **Chevauchement (#14)** : `overlaps()` ne voyait pas une réservation qui englobe entièrement une réservation existante. Je l'ai remplacée par `a.start < b.end && a.end > b.start` et j'ai ajouté Jest avec 18 tests. Deux d'entre eux échouent sans le correctif.
- **Interface (#16, #17)** : balises sémantiques, `lang="fr"`, un `label` par champ, un vrai `button`, des contrastes conformes à WCAG AA, une balise viewport et des panneaux empilés sous 600 px. Lighthouse donne 100 en accessibilité sur l'application lancée.
- **Fin de projet (#18, #19, #20)** : Definition of Ready, Definition of Done, modèle de pull request avec la DoD en cases à cocher, `CHANGELOG.md`, version 1.0.0, tag et GitHub Release.

## Difficultés rencontrées et solutions

- **Docker** : plusieurs commits de correction (nom du `Dockerfile`, fichiers Docker) montrent qu'il a fallu plusieurs essais avant que `docker compose up --build` marche. Plus tard, sur Fedora avec podman, SELinux bloquait `init.sql` quand le clone était sur un disque NTFS. Je suis passé sur un disque ext4 et le volume est monté avec `:z`.
- **Protection de `main`** : la règle exige une approbation. Pour la release, Xavier a approuvé la PR #29, et je n'ai pas contourné la règle.
- **Correctif annoncé mais absent** : en relisant la branche de Xavier, j'ai vu que son commit « fix(#14) » ne corrigeait pas le chevauchement. Un test qui reproduit le cas l'a confirmé, puis j'ai corrigé.

## Compétences mises en œuvre

- Conteneuriser une application et sa base de données.
- Mettre en place la qualité : commits conventionnels, lint, format, tests, audit des dépendances.
- Corriger des failles courantes : injection SQL, XSS, en-têtes HTTP.
- Écrire un test qui échoue avant le correctif et passe après.
- Rendre une interface accessible et responsive, avec un audit Lighthouse.
- Travailler avec des branches, des pull requests, une branche protégée et une release versionnée.
