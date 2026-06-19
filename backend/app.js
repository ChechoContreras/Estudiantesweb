const express = require("express");
const EstudianteRoutes = require("./routes/estudianteRoutes");
const app = express();
app.use(express.json());
app.use("/api", EstudianteRoutes);
module.exports = app;