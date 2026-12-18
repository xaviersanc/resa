jest.mock("../src/repositories/bookings.repository", () => ({
  findByRoom: jest.fn(),
  roomExists: jest.fn(),
  insert: jest.fn(),
}));

const repository = require("../src/repositories/bookings.repository");
const service = require("../src/services/bookings.service");

const existing = [
  {
    title: "Existante",
    start_at: "2026-12-18 10:00",
    end_at: "2026-12-18 11:00",
  },
];
const slot = (start, end) => ({
  start: `2026-12-18 ${start}`,
  end: `2026-12-18 ${end}`,
});

describe("checkRules", () => {
  test("accepte un créneau libre", () => {
    expect(() =>
      service.checkRules(slot("14:00", "15:00"), existing),
    ).not.toThrow();
  });

  test("refuse avant l'ouverture (8h)", () => {
    expect(() => service.checkRules(slot("07:00", "08:30"), [])).toThrow(
      /fermée/,
    );
  });

  test("refuse après la fermeture (18h)", () => {
    expect(() => service.checkRules(slot("17:00", "18:30"), [])).toThrow(
      /fermée/,
    );
  });

  test("accepte 4 h pile et refuse au-delà", () => {
    expect(() => service.checkRules(slot("08:00", "12:00"), [])).not.toThrow();
    expect(() => service.checkRules(slot("08:00", "12:30"), [])).toThrow(
      /4 heures/,
    );
  });

  test.each([
    ["début dans l'existante", "10:30", "11:30"],
    ["fin dans l'existante", "09:30", "10:30"],
    ["englobe l'existante", "09:00", "12:00"],
    ["contenue dans l'existante", "10:15", "10:45"],
    ["identique", "10:00", "11:00"],
  ])("refuse un chevauchement : %s", (_nom, start, end) => {
    expect(() => service.checkRules(slot(start, end), existing)).toThrow(
      /déjà réservé/,
    );
  });

  test.each([
    ["juste avant", "09:00", "10:00"],
    ["juste après", "11:00", "12:00"],
  ])("accepte un créneau contigu : %s", (_nom, start, end) => {
    expect(() => service.checkRules(slot(start, end), existing)).not.toThrow();
  });

  test("refuse un créneau qui passe minuit", () => {
    const nuit = { start: "2026-12-18 23:00", end: "2026-12-19 01:00" };
    expect(() => service.checkRules(nuit, [])).toThrow(/même jour/);
  });
});

describe("createBooking", () => {
  beforeEach(() => {
    jest.resetAllMocks();
    repository.roomExists.mockResolvedValue(true);
    repository.findByRoom.mockResolvedValue(existing);
    repository.insert.mockImplementation(async (b) => ({ id: 1, ...b }));
  });

  const valid = { roomId: 1, title: "Réunion", ...slot("14:00", "15:00") };

  test("crée une réservation valide", async () => {
    await expect(service.createBooking(valid)).resolves.toMatchObject({
      roomId: 1,
    });
  });

  test.each([
    ["salle invalide", { roomId: "x" }],
    ["titre vide", { title: "  " }],
    ["date invalide", { start: "pas une date" }],
    ["fin avant début", { start: "2026-12-18 15:00", end: "2026-12-18 14:00" }],
  ])("rejette (VALIDATION) : %s", async (_nom, patch) => {
    await expect(
      service.createBooking({ ...valid, ...patch }),
    ).rejects.toMatchObject({
      code: "VALIDATION",
    });
  });

  test("rejette une salle inexistante", async () => {
    repository.roomExists.mockResolvedValue(false);
    await expect(service.createBooking(valid)).rejects.toMatchObject({
      code: "VALIDATION",
    });
  });

  test("rejette un chevauchement (BOOKING_RULE)", async () => {
    await expect(
      service.createBooking({ ...valid, ...slot("09:00", "12:00") }),
    ).rejects.toMatchObject({ code: "BOOKING_RULE" });
  });

  test.each([
    ["avant l'ouverture", slot("07:00", "09:00")],
    ["après la fermeture", slot("17:00", "19:00")],
    ["plus de 4 heures", slot("08:00", "13:00")],
  ])(
    "rejette en VALIDATION (400), pas en conflit : %s",
    async (_nom, creneau) => {
      await expect(
        service.createBooking({ ...valid, ...creneau }),
      ).rejects.toMatchObject({ code: "VALIDATION" });
    },
  );
});
