---
title: Audit de sécurité — dépendances vulnérables
labels: securite
---

**Critères d'acceptation**

- [x] `npm audit` : aucune vulnérabilité de niveau high ou critical
- [x] la vulnérabilité la plus grave est expliquée dans la PR (composant, impact, score CVSS)
- [x] hook `pre-push` : `npm audit --audit-level=high`
