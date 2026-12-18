# Definition of Done

Un ticket est terminé quand **toutes** ces cases sont vraies.

## Fonctionnel

- [ ] tous les critères d'acceptation du ticket sont remplis
- [ ] le comportement a été vérifié sur l'application qui tourne (`docker compose up --build`)

## Qualité

- [ ] `npm test` passe, et un test couvre le cas corrigé ou ajouté
- [ ] `npm run lint` et `npx prettier --check .` passent
- [ ] les messages de commit suivent Conventional Commits
- [ ] la documentation concernée (README, backlog) est à jour

## Sécurité

- [ ] `npm audit --audit-level=high` ne remonte rien
- [ ] aucun secret dans le code ni dans l'historique (`.env` non suivi, `secretlint` passe)
- [ ] aucune saisie utilisateur concaténée dans du SQL ou injectée en HTML brut

## Livraison

- [ ] pull request relue et approuvée par un autre membre
- [ ] fusionnée dans `dev`, branche source supprimée
- [ ] ticket fermé avec le lien de la pull request
