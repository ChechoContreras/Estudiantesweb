const express = require("express");
const {
  obtenerEstudiantes,
  obtenerEstudiantePorId,
  crearEstudiante,
  actualizarEstudiante,
  eliminarEstudiante
} = require("../controller/estudianteController");
const router = express.Router();
router.get("/estudiantes", obtenerEstudiantes);
router.get("/estudiantes/:id", obtenerEstudiantePorId);
router.post("/estudiantes", crearEstudiante);
router.put("/estudiantes/:id", actualizarEstudiante);
router.delete("/estudiantes/:id", eliminarEstudiante);
module.exports = router;