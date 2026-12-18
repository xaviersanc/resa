const express = require("express");
const controller = require("../controllers/bookings.controller");
const validateBooking = require("../middlewares/validate-booking");

const router = express.Router();

router.get("/", controller.list);
router.get("/search", controller.search);
router.post("/", validateBooking, controller.create);

module.exports = router;
