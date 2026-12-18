const roomsRepository = require("../repositories/rooms.repository");

const isDate = (value) =>
  typeof value === "string" && !Number.isNaN(new Date(value).getTime());

async function validateBooking(req, res, next) {
  const { roomId, title, start, end } = req.body ?? {};
  const errors = [];
  if (typeof title !== "string" || title.trim() === "") {
    errors.push("L'objet est obligatoire");
  }
  if (!isDate(start) || !isDate(end)) {
    errors.push("Dates de début et de fin obligatoires");
  } else if (new Date(end) <= new Date(start)) {
    errors.push("La fin doit être après le début");
  }
  try {
    const id = Number(roomId);
    if (!Number.isInteger(id) || !(await roomsRepository.findById(id))) {
      errors.push("Salle inconnue");
    }
  } catch (err) {
    return next(err);
  }
  if (errors.length > 0) {
    return res.status(400).json({ error: errors.join(" ; ") });
  }
  next();
}

module.exports = validateBooking;
