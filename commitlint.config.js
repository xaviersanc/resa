module.exports = {
  extends: ["@commitlint/config-conventional"],
  // la description peut commencer par une majuscule : « feat: Ajouter … »
  rules: { "subject-case": [0] },
};
