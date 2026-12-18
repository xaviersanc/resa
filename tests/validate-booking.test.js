/**
 * Tests du middleware validate-booking : chaque entrée invalide doit donner
 * un 400 avec un message clair, sans jamais atteindre le contrôleur.
 * Le repository des salles est simulé : aucune base n'est nécessaire.
 */
jest.mock("../src/repositories/rooms.repository", () => ({
  findById: jest.fn(),
}));

const roomsRepository = require("../src/repositories/rooms.repository");
const validateBooking = require("../src/middlewares/validate-booking");

const valid = {
  roomId: 2,
  title: "Réunion",
  start: "2026-12-15T09:00",
  end: "2026-12-15T10:00",
};

// Exécute le middleware avec un corps donné et renvoie ce qu'il a produit.
async function run(body) {
  const res = {
    status: jest.fn().mockReturnThis(),
    json: jest.fn().mockReturnThis(),
  };
  const next = jest.fn();
  await validateBooking({ body }, res, next);
  return { res, next };
}

beforeEach(() => {
  jest.resetAllMocks();
  roomsRepository.findById.mockResolvedValue({ id: 2, name: "F205" });
});

describe("validateBooking", () => {
  test("laisse passer une entrée valide", async () => {
    const { res, next } = await run(valid);
    expect(next).toHaveBeenCalledWith();
    expect(res.status).not.toHaveBeenCalled();
  });

  test.each([
    [
      "fin avant début",
      { start: "2026-12-15T11:00", end: "2026-12-15T10:00" },
      "La fin doit être après le début",
    ],
    [
      "fin égale au début",
      { end: "2026-12-15T09:00" },
      "La fin doit être après le début",
    ],
    ["titre vide", { title: "" }, "L'objet est obligatoire"],
    ["titre d'espaces", { title: "   " }, "L'objet est obligatoire"],
    ["titre absent", { title: undefined }, "L'objet est obligatoire"],
    ["titre qui n'est pas un texte", { title: 42 }, "L'objet est obligatoire"],
    [
      "début absent",
      { start: undefined },
      "Dates de début et de fin obligatoires",
    ],
    [
      "fin illisible",
      { end: "pas une date" },
      "Dates de début et de fin obligatoires",
    ],
  ])("refuse en 400 : %s", async (_nom, patch, message) => {
    const { res, next } = await run({ ...valid, ...patch });
    expect(res.status).toHaveBeenCalledWith(400);
    expect(res.json).toHaveBeenCalledWith({
      error: expect.stringContaining(message),
    });
    expect(next).not.toHaveBeenCalled();
  });

  test.each([
    ["salle inexistante", 999],
    ["identifiant non numérique", "x"],
    ["identifiant décimal", 1.5],
    ["identifiant absent", undefined],
  ])("refuse en 400 « Salle inconnue » : %s", async (_nom, roomId) => {
    roomsRepository.findById.mockResolvedValue(undefined);
    const { res, next } = await run({ ...valid, roomId });
    expect(res.status).toHaveBeenCalledWith(400);
    expect(res.json).toHaveBeenCalledWith({
      error: expect.stringContaining("Salle inconnue"),
    });
    expect(next).not.toHaveBeenCalled();
  });

  test("ne lit pas la base quand l'identifiant n'est pas un entier", async () => {
    await run({ ...valid, roomId: "x" });
    expect(roomsRepository.findById).not.toHaveBeenCalled();
  });

  test("regroupe plusieurs erreurs dans un seul message", async () => {
    roomsRepository.findById.mockResolvedValue(undefined);
    const { res } = await run({ roomId: 999, title: "" });
    const message = res.json.mock.calls[0][0].error;
    expect(message).toContain("L'objet est obligatoire");
    expect(message).toContain("Dates de début et de fin obligatoires");
    expect(message).toContain("Salle inconnue");
  });

  test("traite un corps absent comme une entrée invalide", async () => {
    const { res, next } = await run(undefined);
    expect(res.status).toHaveBeenCalledWith(400);
    expect(next).not.toHaveBeenCalled();
  });

  test("transmet une erreur de base à next (500), pas en 400", async () => {
    const panne = new Error("base indisponible");
    roomsRepository.findById.mockRejectedValue(panne);
    const { res, next } = await run(valid);
    expect(next).toHaveBeenCalledWith(panne);
    expect(res.status).not.toHaveBeenCalled();
  });
});
