const estudiantes = require("../models/estudianteModels");
const obtenerEstudiantes = (req, res) => {
  res.json(estudiantes);
};
const obtenerEstudiantePorId = (req, res) => {
  const id = parseInt(req.params.id);
  const estudiante = estudiantes.find(e => e.id === id);
  if (!estudiante) {
    return res.status(404).json({ mensaje: "Estudiante no encontrado" });
  }
  res.json(estudiante);
};
const crearEstudiante = (req, res) => {
  const nuevoEstudiante = {
    id: estudiantes.length + 1,
    nombre: req.body.nombre
  };
  estudiantes.push(nuevoEstudiante);
  res.status(201).json(nuevoEstudiante);
};
const actualizarEstudiante = (req, res) => {
  const id = parseInt(req.params.id);
  const estudiante = estudiantes.find(e => e.id === id);
  if (!estudiante) {
    return res.status(404).json({ mensaje: "Estudiante no encontrado" });
  }
  estudiante.nombre = req.body.nombre;
  res.json(estudiante);
};
const eliminarEstudiante = (req, res) => {
  const id = parseInt(req.params.id);
  const indice = estudiantes.findIndex(e => e.id === id);
  if (indice === -1) {
    return res.status(404).json({ mensaje: "Estudiante no encontrado" });
  }
  const estudianteEliminado = estudiantes.splice(indice, 1);
  res.json({
    mensaje: "Estudiante eliminado correctamente",
    estudiante: estudianteEliminado[0]
  });
};
module.exports = {
  obtenerEstudiantes,
  obtenerEstudiantePorId,
  crearEstudiante,
  actualizarEstudiante,
  eliminarEstudiante
};