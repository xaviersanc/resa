const path = require("path");
const express = require("express");
const cors = require("cors");
const helmet = require("helmet");
const roomsRoutes = require("./routes/rooms.routes");
const bookingsRoutes = require("./routes/bookings.routes");

const app = express();

app.disable("x-powered-by");
app.use(
  helmet({
    contentSecurityPolicy: { directives: { upgradeInsecureRequests: null } },
  }),
);
app.use(
  cors({
    origin:
      process.env.APP_ORIGIN || `http://localhost:${process.env.PORT || 3000}`,
  }),
);
app.use(express.json());
app.use(express.static(path.join(__dirname, "..", "public")));

app.use("/api/rooms", roomsRoutes);
app.use("/api/bookings", bookingsRoutes);

app.use((err, req, res, _next) => {
  console.error(err);
  const status = err.status >= 400 && err.status < 500 ? err.status : 500;
  res.status(status).json({
    error: status === 500 ? "Erreur interne du serveur" : "Requête invalide",
  });
});

module.exports = app;
