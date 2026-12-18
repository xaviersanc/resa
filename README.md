# Résa

Application de réservation des salles du campus.

## Prérequis

| Outil                      | Version            | Pour quoi faire                                 |
| -------------------------- | ------------------ | ----------------------------------------------- |
| Git                        | récent             | cloner le dépôt                                 |
| Docker + Docker Compose v2 | Docker 24 ou plus  | lancer l'application et PostgreSQL              |
| Node.js                    | 26 (voir `.nvmrc`) | développer hors conteneur, hooks Git (Lab 2)    |

PostgreSQL n'est **pas** à installer : il tourne dans Docker.

## Démarrer en 3 commandes

```bash
git clone https://github.com/xaviersanc/resa.git
cd resa
cp .env.example .env      # puis choisir un mot de passe pour PGPASSWORD
docker compose up --build
```

L'application est disponible sur <http://localhost:3000>.

`PGPASSWORD` : lettres et chiffres uniquement (`$`, `#`, espaces et guillemets posent problème).
Ne versionnez jamais `.env`.

## Vérifier son poste

```bash
npm run doctor
```

## Développer sans reconstruire l'image

```bash
nvm use            # Windows (nvm-windows) : nvm use 26
npm ci
docker compose up -d db
npm run dev
```

## Dépannage

- **Port déjà utilisé** : changez `PORT` (application) ou `PGPORT` (base) dans `.env`, puis relancez.
- **Réinitialiser la base** : `docker compose down -v`. `db/init.sql` ne s'exécute qu'au premier démarrage, sur un volume vide.
- **`Configuration manquante : PG…`** : `.env` n'existe pas ou est incomplet. Refaites `cp .env.example .env`.
- **`password authentication failed`** : vous avez changé `PGPASSWORD` après le premier démarrage. Faites `docker compose down -v`.
- **Linux, `permission denied` sur Docker** : `sudo usermod -aG docker $USER`, puis reconnectez-vous.
- **Windows, le démon Docker ne répond pas** : lancez Docker Desktop.
- **Mauvaise version de Node** : `nvm use` (Windows : `nvm use 26`).

## Contribuer

Chaque modification part d'un ticket :

1. Crée une branche depuis `dev` à jour, nommée `type/numero-description` (par exemple `fix/14-chevauchement`, `docs/37-contribuer`).
2. Ouvre une pull request vers `dev`, avec `Closes #numero` dans la description.
3. Une PR par ticket, relue et approuvée par un autre membre : `dev` est protégée, un push direct est refusé.
4. Fusion en _squash merge_ : un commit par ticket sur `dev`.

La release se fait par une PR `dev` → `main`, ouverte par Alexandre.

Les messages de commit suivent la convention [Conventional Commits](https://www.conventionalcommits.org/fr/v1.0.0/) :

```
type(portée optionnelle): description courte à l'impératif
```

Types autorisés : `feat`, `fix`, `docs`, `style`, `refactor`, `perf`, `test`, `build`, `ci`, `chore`, `revert`.

```bash
git commit -m "feat(salles): ajouter le filtre par capacité"   # accepté
git commit -m "update"                                          # refusé
```

Les hooks Git (Husky + commitlint) s'installent automatiquement avec `npm install` ; un message non conforme fait échouer le commit.

Avant chaque commit, `lint-staged` lance ESLint et Prettier sur les fichiers indexés, puis `secretlint` cherche les secrets. `npm run lint` et `npm run format` les lancent sur tout le projet.

## Équipe

| Membre            | GitHub                                       | Rôles au Lab 1 | Notes de contribution                              |
| ----------------- | -------------------------------------------- | -------------- | -------------------------------------------------- |
| Xavier Sanchez    | [@xaviersanc](https://github.com/xaviersanc) | A et B         | [docs/contributions/xavier.md](docs/contributions/xavier.md)       |
| Alexandre Sanchez | commits « SANCHEZ Alexandre » | C              | [docs/contributions/alexandre.md](docs/contributions/alexandre.md) |

Les rôles A, B et C sont ceux attribués au Lab 1. Le dépôt est hébergé sur le compte de Xavier ; les commits d'Alexandre portent le nom « SANCHEZ Alexandre ».
