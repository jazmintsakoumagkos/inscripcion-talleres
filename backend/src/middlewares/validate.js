import { AppError } from '../utils/AppError.js';

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function requireObject(value, label) {
  if (!value || typeof value !== 'object' || Array.isArray(value)) {
    throw new AppError(400, 'VALIDATION_ERROR', `${label} debe ser un objeto JSON.`);
  }
}

function rejectUnknownKeys(value, allowed) {
  const extra = Object.keys(value).find((key) => !allowed.includes(key));
  if (extra) throw new AppError(400, 'VALIDATION_ERROR', `El campo '${extra}' no está permitido.`);
}

function requiredString(value, field) {
  if (typeof value !== 'string' || value.trim().length === 0) {
    throw new AppError(400, 'VALIDATION_ERROR', `'${field}' debe ser un texto no vacío.`);
  }
  return value.trim();
}

function validDate(value) {
  if (typeof value !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
  const date = new Date(`${value}T00:00:00.000Z`);
  return !Number.isNaN(date.valueOf()) && date.toISOString().slice(0, 10) === value;
}

export function validateCreateTaller(req, _res, next) {
  try {
    requireObject(req.body, 'El cuerpo');
    rejectUnknownKeys(req.body, ['nombre', 'descripcion', 'cupo', 'fechaInicio']);
    const nombre = requiredString(req.body.nombre, 'nombre');
    const descripcion = requiredString(req.body.descripcion, 'descripcion');
    if (!Number.isInteger(req.body.cupo) || req.body.cupo <= 0) {
      throw new AppError(400, 'VALIDATION_ERROR', "'cupo' debe ser un entero positivo.");
    }
    if (!validDate(req.body.fechaInicio)) {
      throw new AppError(400, 'VALIDATION_ERROR', "'fechaInicio' debe ser una fecha válida con formato YYYY-MM-DD.");
    }
    req.validatedBody = { nombre, descripcion, cupo: req.body.cupo, fechaInicio: new Date(`${req.body.fechaInicio}T00:00:00.000Z`) };
    next();
  } catch (error) { next(error); }
}

export function validateParticipant(req, _res, next) {
  try {
    requireObject(req.body, 'El cuerpo');
    rejectUnknownKeys(req.body, ['nombre', 'email']);
    const nombre = requiredString(req.body.nombre, 'nombre');
    const email = requiredString(req.body.email, 'email').trim();
    if (!emailPattern.test(email)) throw new AppError(400, 'VALIDATION_ERROR', "'email' debe tener un formato válido.");
    req.validatedBody = { nombre, email };
    next();
  } catch (error) { next(error); }
}

export function validateWorkshopId(req, _res, next) {
  if (!/^[a-f\d]{24}$/i.test(req.params.id)) {
    return next(new AppError(400, 'VALIDATION_ERROR', "'id' debe ser un ObjectId válido."));
  }
  next();
}

export function validateCancellationEmail(req, _res, next) {
  const email = req.params.email;
  if (typeof email !== 'string' || !emailPattern.test(email.trim())) {
    return next(new AppError(400, 'VALIDATION_ERROR', "'email' debe tener un formato válido."));
  }
  next();
}
