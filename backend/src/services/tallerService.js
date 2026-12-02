import { Taller } from '../models/Taller.js';
import { AppError } from '../utils/AppError.js';
import { normalizeEmail } from '../utils/normalizeEmail.js';

function serialize(taller) {
  const data = taller.toObject ? taller.toObject() : taller;
  return { ...data, lugaresDisponibles: data.cupo - data.inscriptos.length };
}

export async function crearTaller(payload) {
  const taller = await Taller.create({ ...payload, inscriptos: [] });
  return serialize(taller);
}

export async function listarTalleres() {
  const talleres = await Taller.find().sort({ fechaInicio: 1, _id: 1 }).lean();
  return talleres.map(serialize);
}

export async function listarDisponibles() {
  const talleres = await Taller.find({ $expr: { $lt: [{ $size: { $ifNull: ['$inscriptos', []] } }, '$cupo'] } })
    .sort({ fechaInicio: 1, _id: 1 }).lean();
  return talleres.map(serialize);
}

export async function inscribirParticipante(id, participante) {
  const email = normalizeEmail(participante.email);
  const taller = await Taller.findOneAndUpdate(
    {
      _id: id,
      'inscriptos.email': { $ne: email },
      $expr: { $lt: [{ $size: { $ifNull: ['$inscriptos', []] } }, '$cupo'] },
    },
    { $push: { inscriptos: { nombre: participante.nombre, email } } },
    { new: true, runValidators: true },
  );
  if (taller) return serialize(taller);

  const current = await Taller.findById(id).lean();
  if (!current) throw new AppError(404, 'TALLER_NOT_FOUND', 'El taller no existe.');
  if (current.inscriptos.some((entry) => normalizeEmail(entry.email) === email)) {
    throw new AppError(409, 'EMAIL_ALREADY_REGISTERED', 'El email ya está inscripto en este taller.');
  }
  throw new AppError(409, 'WORKSHOP_FULL', 'El taller no tiene lugares disponibles.');
}

export async function cancelarInscripcion(id, rawEmail) {
  const email = normalizeEmail(rawEmail);
  const taller = await Taller.findOneAndUpdate(
    { _id: id, 'inscriptos.email': email },
    { $pull: { inscriptos: { email } } },
    { new: true },
  );
  if (!taller) {
    const exists = await Taller.exists({ _id: id });
    if (!exists) throw new AppError(404, 'TALLER_NOT_FOUND', 'El taller no existe.');
    throw new AppError(404, 'REGISTRATION_NOT_FOUND', 'No existe una inscripción con ese email en este taller.');
  }
  return { message: 'La inscripción fue cancelada.', taller: serialize(taller) };
}
