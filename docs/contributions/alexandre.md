# Contribution de Alexandre

> **Partie factuelle générée à partir de l'historique git et des pull requests.**
> Les sections « À rédiger » sont à écrire par Alexandre lui-même : c'est son bilan personnel.

**Rôles au Lab 1** : C

## Tickets

> Attribution déduite des messages de commit (les issues n'ont pas d'assigné) : à vérifier.

- [#4](https://github.com/xaviersanc/resa/issues/4) conteneurisation (Dockerfile, `.dockerignore`, docker-compose)
- [#7](https://github.com/xaviersanc/resa/issues/7) commits conventionnels (commitlint, Husky)
- [#8](https://github.com/xaviersanc/resa/issues/8) ESLint, Prettier, lint-staged
- [#11](https://github.com/xaviersanc/resa/issues/11) injection SQL dans la recherche
- [#12](https://github.com/xaviersanc/resa/issues/12) XSS sur les titres de réservation
- [#13](https://github.com/xaviersanc/resa/issues/13) durcissement HTTP (helmet, CORS, erreurs)
- [#14](https://github.com/xaviersanc/resa/issues/14) correction du chevauchement et tests Jest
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

Résa est une application web de réservation des salles du campus (Node.js, Express, PostgreSQL), travaillée en binôme avec Xavier dans le cadre des Labs 1 et 2. Le but était de la rendre reproductible, sûre et livrable : démarrage en quelques commandes, qualité automatisée, failles corrigées, version 1.0.0 publiée le 18/12/2026.

J'ai tenu le rôle C au Lab 1, puis pris en charge l'essentiel des tickets de sécurité (11, 12, 13), de qualité (7, 8), le correctif de chevauchement avec ses tests (14), l'interface (16, 17) et les documents agile et de release (18, 19, 20).

## Réalisations et choix techniques

- **Conteneurisation (#4)** : `Dockerfile` avec utilisateur non-root et dépendances de production seulement, `.dockerignore`, `docker-compose.yml` avec PostgreSQL 17, volume nommé et `db/init.sql` joué au premier démarrage.
- **Qualité automatisée (#7, #8)** : commitlint et Husky pour refuser les messages non conformes, ESLint, Prettier et lint-staged au `pre-commit`, pour ne contrôler que les fichiers indexés.
- **Sécurité (#11, #12, #13)** :
  - Injection SQL : la recherche devient une requête paramétrée.
  - XSS : les titres sont écrits avec `textContent` et non plus avec `innerHTML`.
  - Durcissement HTTP : helmet avec Content-Security-Policy, CORS limité à l'origine de l'application, erreurs 500 sans pile d'appels.
- **Fiabilité métier (#14)** : `overlaps()` ne détectait pas une réservation englobant un créneau existant. Je l'ai remplacée par `a.start < b.end && a.end > b.start` et j'ai ajouté Jest avec 18 tests, dont deux qui échouent sans la correction.
- **Interface (#16, #17)** : balises sémantiques, `lang="fr"`, un `label` par champ, vrai `button`, contrastes WCAG AA, viewport et panneaux empilés sous 600 px. Lighthouse accessibilité mesuré à 100 sur l'application lancée.
- **Agile et livraison (#18, #19, #20)** : DoR, DoD, modèle de pull request avec la DoD en cases à cocher, `CHANGELOG.md`, version 1.0.0, tag et GitHub Release.

## Difficultés rencontrées et solutions

- **Conteneurisation** : plusieurs commits de correction (nom du `Dockerfile`, fichiers Docker) montrent des allers-retours avant que `docker compose up --build` fonctionne. Sur un poste Fedora avec podman, un clone sur un disque NTFS faisait bloquer `init.sql` par SELinux ; je l'ai résolu en travaillant sur un disque ext4 et avec le suffixe `:z` sur le volume.
- **Protection de `main`** : la règle exige une approbation. Pour la release, il a fallu que Xavier approuve la PR #29, et je n'ai pas contourné la règle.
- **Revue de code** : mon correctif du chevauchement est né de la relecture de la branche de Xavier, dont le commit annonçait une correction qui n'en était pas une. La vérification par un test a levé le doute.

## Compétences mises en œuvre

- Conteneuriser une application et sa base de données.
- Mettre en place une chaîne qualité (commits conventionnels, lint, format, tests, audit des dépendances).
- Identifier et corriger des failles courantes : injection SQL, XSS, en-têtes HTTP.
- Écrire des tests unitaires qui prouvent un bug avant et après correction.
- Rendre une interface accessible et responsive, avec un audit Lighthouse.
- Travailler en équipe avec des branches, des pull requests, une branche protégée et une release versionnée.
