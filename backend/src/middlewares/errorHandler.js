import { AppError } from '../utils/AppError.js';

export function notFound(_req, _res, next) {
  next(new AppError(404, 'NOT_FOUND', 'La ruta solicitada no existe.'));
}

export function errorHandler(error, _req, res, _next) {
  if (error instanceof AppError) {
    return res.status(error.status).json({ success: false, error: { code: error.code, message: error.message } });
  }
  if (error?.type === 'entity.parse.failed') {
    return res.status(400).json({ success: false, error: { code: 'VALIDATION_ERROR', message: 'El cuerpo debe contener JSON válido.' } });
  }
  if (error?.name === 'ValidationError' || error?.name === 'CastError') {
    return res.status(400).json({ success: false, error: { code: 'VALIDATION_ERROR', message: 'Los datos enviados no son válidos.' } });
  }
  // No registrar error.message: los controladores o drivers pueden incluir información sensible.
  console.error('Error inesperado al procesar la solicitud.');
  return res.status(500).json({ success: false, error: { code: 'INTERNAL_ERROR', message: 'Ocurrió un error interno.' } });
}
