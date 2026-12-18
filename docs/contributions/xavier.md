# Contribution de Xavier

> Les listes de tickets, pull requests et commits viennent de l'historique git. Les quatre sections suivantes sont mon bilan personnel.

**Rôles au Lab 1** : A et B

## Tickets

> Attribution vérifiée sur l'historique git : auteur de chaque commit et de chaque fichier ajouté. Les issues n'ont pas d'assigné.

- [#1](https://github.com/xaviersanc/resa/issues/1) README de démarrage
- [#2](https://github.com/xaviersanc/resa/issues/2) version de Node (`.nvmrc`)
- [#3](https://github.com/xaviersanc/resa/issues/3) `.env` retiré du suivi et `.env.example`
- [#5](https://github.com/xaviersanc/resa/issues/5) configuration de l'éditeur (`.editorconfig`, extensions VS Code)
- [#6](https://github.com/xaviersanc/resa/issues/6) protection de `main` : ruleset « pas touche au main » créé par Xavier sur son dépôt
- [#7](https://github.com/xaviersanc/resa/issues/7) hook `commit-msg` avec commitlint, en complément de la configuration ajoutée par Alexandre
- [#9](https://github.com/xaviersanc/resa/issues/9) blocage des secrets : `secretlint` et hook `pre-commit` (ses commits sont étiquetés « #9 »)
- [#10](https://github.com/xaviersanc/resa/issues/10) hook `pre-push` avec `npm audit` et mise à jour de la dépendance vulnérable
- [#15](https://github.com/xaviersanc/resa/issues/15) validation des entrées de `POST /api/bookings` (commit « fix(#14) », PR #27)

## Pull requests

- [#23](https://github.com/xaviersanc/resa/pull/23), [#24](https://github.com/xaviersanc/resa/pull/24) Xav
- [#25](https://github.com/xaviersanc/resa/pull/25) dépendance vulnérable
- [#27](https://github.com/xaviersanc/resa/pull/27) validation des entrées de `POST /api/bookings`

## Commits

- `046a53f` fix(#14): chevauchement api
- `bca473f` fix: dependance vulnerable
- `5f7aec5` feat(#9): maj des docs
- `dd07198` feat(#9): ajout de husky
- `a03d9f5` fix: 07 commits conventionnels
- `84df0b9` chore: ajouter commitlint et husky
- `093cb73` fix #1
- `866e330` test
- `466766b` résolution issue #5
- `2d8ffc1` correction node.js (issue #2)
- `18df637` règlement d'issue 3
- `f249f3e` ajout doc
- `dd11f41` Initial commit

## Contexte et objectifs

Résa est une application web de réservation des salles du campus (Node.js, Express, PostgreSQL). Je l'ai développée en binôme avec Alexandre pendant les Labs 1 et 2. Le point de départ posait deux problèmes : elle ne démarrait que sur le poste de son auteur, et elle contenait des failles.

L'objectif du projet était de la rendre reproductible, de la protéger contre les erreurs courantes (secret commité, dépendance vulnérable, commit mal formé) et de la publier en version 1.0.0, puis 1.0.1.

Au Lab 1, j'ai tenu les rôles A (versions et éditeur) et B (configuration et secrets). Ensuite, je me suis occupé de l'outillage qui protège le dépôt (hooks Git, blocage des secrets, audit des dépendances), de la protection de `main` et de la validation des entrées de l'API.

## Réalisations et choix techniques

- **Démarrage reproductible (#1, #2, #3, #5)** : `.nvmrc` et `engines` fixent Node 26. `.editorconfig`, `.gitattributes` et `.vscode/` donnent les mêmes fins de ligne (LF) et les mêmes extensions à tout le monde. J'ai retiré `.env` du suivi et ajouté `.env.example`, pour que le mot de passe n'apparaisse plus dans le dépôt. Le README donne 3 commandes pour démarrer.
- **Garde-fous Git (#6, #7, #9, #10)** : la branche `main` est protégée par un ruleset : pas de suppression, pas de push forcé, et une pull request avec approbation. Le hook `commit-msg` vérifie le format des commits avec commitlint. Le hook `pre-commit` lance `secretlint` sur les fichiers indexés pour bloquer un secret avant qu'il soit commité. Le hook `pre-push` lance `npm audit --audit-level=high`. Les hooks Husky s'installent avec `npm install` (script `prepare`), donc chaque membre les a sans rien configurer.
- **Dépendance vulnérable (#10)** : j'ai mis à jour `express` vers la version corrigée signalée par `npm audit` et ajouté le hook `pre-push`, pour qu'une vulnérabilité de niveau high bloque le push.
- **Validation des entrées (#15)** : `POST /api/bookings` contrôle la salle, le titre et les dates avant d'écrire en base. Une entrée invalide renvoie 400 avec un message, au lieu d'une erreur 500 venant de la contrainte `CHECK` de PostgreSQL. Dans la version 1.0.1, les créneaux hors horaires ou de plus de 4 h renvoient aussi 400, et seul le chevauchement renvoie 409.
- **Relecture et vérification** : j'ai approuvé la pull request de release 1.0.1 après avoir lu le diff. J'ai aussi suivi les 3 commandes du README sur un clone neuf de `main` (le 18/12/2026) : l'application démarre, `/api/rooms` et `/api/bookings` répondent. Les conteneurs de test ont été supprimés ensuite.

## Difficultés rencontrées et solutions

- **Un secret déjà dans le dépôt (#3)** : `.env` était versionné avec son mot de passe, qui est resté dans l'historique. Retirer le fichier du suivi (`git rm --cached`) ne suffit pas : le mot de passe est à considérer comme compromis. J'ai donc ajouté `.env.example`, `.gitignore`, puis `secretlint` en `pre-commit` (#9) pour que cela ne se reproduise pas.
- **Commits refusés par commitlint (#7)** : mes premiers messages (`fix #1`, `test`, `règlement d'issue 3`) ne respectaient pas le format. Quand le hook `commit-msg` est arrivé, j'ai dû écrire les suivants en Conventional Commits (`feat(#9): …`, `fix: …`). Les commits d'avant sont restés tels quels, parce que je n'ai pas réécrit l'historique d'une branche partagée.
- **Un commit mal étiqueté** : mon commit `fix(#14): chevauchement api` portait en réalité la validation du ticket #15, et il ne corrigeait pas `overlaps()`. Alexandre l'a vu en relisant la branche, puis a corrigé le chevauchement avec des tests (#14). Depuis, je vérifie qu'un test échoue avant le correctif et passe après, et que le numéro de ticket du message correspond au contenu du commit.
- **Étiquette #9 et Husky** : mes commits « #9 » contiennent aussi l'installation de Husky, qui sert aussi au #7. La répartition vérifiée sur git donne donc `secretlint` et `pre-commit` au #9 ; Husky est le socle commun aux hooks.
- **Une règle de protection qui bloque, par construction** : avec la règle sur `main`, une pull request sans approbation ne peut pas être fusionnée. C'est le but : pour la release, la PR #32 a attendu mon approbation, donnée après relecture.
- **Variable renommée** : `CORS_ORIGIN` est devenue `APP_ORIGIN`, et l'ancienne n'est plus lue. Mon `.env` local n'avait pas `CORS_ORIGIN`, donc rien n'a cassé ; j'y ai ajouté `APP_ORIGIN` pour rester aligné avec `.env.example`.

## Compétences mises en œuvre

- Rendre un projet reproductible : version de Node fixée, variables d'environnement, `.env.example`, README testé sur un clone neuf.
- Gérer les secrets : ne pas versionner `.env`, bloquer un secret avant le commit avec `secretlint`.
- Automatiser des contrôles avec des hooks Git (Husky, commitlint, `npm audit`), et en connaître les limites : un hook se contourne avec `--no-verify`, seule une CI ou une règle de protection est obligatoire.
- Protéger une branche et pratiquer la revue de code : ruleset sur `main`, pull requests, approbation après lecture du diff.
- Valider des entrées côté serveur et choisir le bon code HTTP (400 pour une entrée invalide, 409 pour un conflit).
- Écrire des messages de commit au format Conventional Commits, avec un numéro de ticket qui correspond au contenu.
- Vérifier une affirmation avant de la publier : relire l'historique git et tester le README au lieu de s'en remettre à ce que les fiches annoncent.
