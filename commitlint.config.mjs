// Conventional Commits: tipo(ámbito opcional): descripción en presente.
// Ejemplos: "feat(registro): valida el cupo", "fix: corrige la hora local".
const config = {
  extends: ["@commitlint/config-conventional"],
  rules: {
    "header-max-length": [2, "always", 100],
    // Los commits de Dependabot traen líneas largas en el cuerpo.
    "body-max-line-length": [0],
    "footer-max-line-length": [0],
  },
};

export default config;
