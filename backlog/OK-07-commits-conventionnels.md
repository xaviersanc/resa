---
title: Normaliser les messages de commit
labels: git
---

L'historique ressemble à « first commit », « fix », « wip ». Impossible d'écrire un CHANGELOG.

**Critères d'acceptation**

- [x] la convention Conventional Commits est documentée dans le README (section « Contribuer »)
- [x] Husky est installé : `npm install` active les hooks
- [x] hook `commit-msg` avec commitlint : `git commit -m "update"` est refusé
