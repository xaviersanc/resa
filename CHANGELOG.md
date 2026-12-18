# Changelog

Toutes les évolutions notables de Résa. Format inspiré de [Keep a Changelog](https://keepachangelog.com/fr/1.1.0/), versions [SemVer](https://semver.org/lang/fr/), commits [Conventional Commits](https://www.conventionalcommits.org/fr/v1.0.0/).

## [1.0.1] - 2026-12-18

Corrections issues de la revue des Labs 3 et 4.

### Ajouté

- `eslint-plugin-security` dans la configuration ESLint
- Variable `APP_ORIGIN` dans `.env.example`
- Notes de contribution d'Alexandre et de Xavier, avec la répartition des tickets vérifiée sur l'historique git (#20)

### Modifié

- `POST /api/bookings` renvoie 400 pour un créneau hors horaires (8h-18h) ou de plus de 4 h ; seul un chevauchement renvoie 409
- La variable d'origine CORS s'appelle désormais `APP_ORIGIN` (l'ancienne `CORS_ORIGIN` n'est plus lue)
- `helmet` n'envoie plus `upgrade-insecure-requests`
- La page a un titre `h1` et le logo décoratif a un `alt` vide

## [1.0.0] - 2026-12-18

Première version publiée : application de réservation des salles du campus, conteneurisée, testée et durcie.

### Ajouté

- Conteneurisation : `Dockerfile` (utilisateur non-root), `docker-compose.yml` avec PostgreSQL 17 et volume nommé, `.dockerignore` (#4)
- Version de Node fixée (`.nvmrc`, `engines`) et `npm run doctor` (#2)
- Configuration d'éditeur partagée (#5)
- Commitlint et Husky : les messages non conformes sont refusés (#7)
- ESLint, Prettier et lint-staged au `pre-commit` (#8)
- Hook `pre-push` : `npm audit --audit-level=high` (#10)
- En-têtes de sécurité (helmet, Content-Security-Policy), CORS limité, erreurs 500 sans pile d'appels (#13)
- Validation de `POST /api/bookings` : 400 sur entrée invalide, 409 sur conflit de créneau (#15)
- Tests unitaires Jest sur `bookings.service` (`npm test`) (#14)
- Definition of Ready, Definition of Done et modèle de pull request (#18)
- Notes de contribution individuelles (#20)

### Modifié

- Interface adaptée au mobile : viewport, panneaux empilés sous 600 px (#17)
- Interface accessible : labels, vrai bouton, contrastes WCAG AA, structure sémantique, `lang="fr"` ; Lighthouse accessibilité 100 (#16)
- `.env` n'est plus versionné ; `.env.example` sert de modèle (#3)
- README : prérequis, démarrage en 3 commandes, dépannage, équipe (#1)

### Corrigé

- Une réservation qui englobe entièrement une réservation existante n'est plus acceptée (#14)

### Sécurité

- Injection SQL dans la recherche de réservations : requête paramétrée (#11)
- XSS sur les titres de réservation : affichage en texte, plus de `innerHTML` (#12)
- Dépendance vulnérable mise à jour (#10)
- Mot de passe exposé retiré du code (#3)
