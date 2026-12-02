import type { ApiEnvelope, NuevaInscripcion, NuevoTaller, Taller } from '../types/taller';

const apiBaseUrl = (import.meta.env.VITE_API_BASE_URL || 'http://localhost:3000/api').replace(/\/$/, '');

export class ApiError extends Error {
  constructor(message: string, readonly status?: number, readonly code?: string) {
    super(message);
    this.name = 'ApiError';
  }
}

async function request<T>(path: string, init?: RequestInit): Promise<T> {
  let response: Response;
  try {
    const headers = new Headers(init?.headers);
    if (!headers.has('Content-Type')) headers.set('Content-Type', 'application/json');
    response = await fetch(`${apiBaseUrl}${path}`, {
      ...init,
      headers,
    });
  } catch {
    throw new ApiError('No se pudo conectar con el servidor. Intenta nuevamente.');
  }

  let envelope: ApiEnvelope<T> | undefined;
  try {
    envelope = await response.json() as ApiEnvelope<T>;
  } catch {
    if (response.ok) throw new ApiError('El servidor devolvió una respuesta inválida.', response.status);
  }

  if (!response.ok || !envelope?.success) {
    throw new ApiError(
      envelope?.error?.message ?? 'No se pudo completar la solicitud.',
      response.status,
      envelope?.error?.code,
    );
  }
  if (envelope.data === undefined) throw new ApiError('La respuesta del servidor está incompleta.', response.status);
  return envelope.data;
}

export const tallerApi = {
  listar: () => request<Taller[]>('/talleres'),
  crear: (taller: NuevoTaller) => request<Taller>('/talleres', { method: 'POST', body: JSON.stringify(taller) }),
  inscribir: (id: string, participante: NuevaInscripcion) => request<Taller>(`/talleres/${id}/inscripciones`, { method: 'POST', body: JSON.stringify(participante) }),
  cancelar: (id: string, email: string) => request<{ message: string; taller: Taller }>(`/talleres/${id}/inscripciones/${encodeURIComponent(email)}`, { method: 'DELETE' }),
};
