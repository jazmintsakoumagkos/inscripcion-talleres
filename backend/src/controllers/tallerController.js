import * as tallerService from '../services/tallerService.js';

export async function crear(req, res) {
  const data = await tallerService.crearTaller(req.validatedBody);
  res.status(201).json({ success: true, data });
}

export async function listar(_req, res) {
  const data = await tallerService.listarTalleres();
  res.status(200).json({ success: true, data });
}

export async function disponibles(_req, res) {
  const data = await tallerService.listarDisponibles();
  res.status(200).json({ success: true, data });
}

export async function inscribir(req, res) {
  const data = await tallerService.inscribirParticipante(req.params.id, req.validatedBody);
  res.status(201).json({ success: true, data });
}

export async function cancelar(req, res) {
  const data = await tallerService.cancelarInscripcion(req.params.id, req.params.email);
  res.status(200).json({ success: true, data });
}
