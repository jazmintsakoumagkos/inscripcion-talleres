export interface Participante {
  nombre: string;
  email: string;
}

export interface Taller {
  _id: string;
  nombre: string;
  descripcion: string;
  cupo: number;
  fechaInicio: string;
  inscriptos: Participante[];
  lugaresDisponibles: number;
}

export interface NuevoTaller {
  nombre: string;
  descripcion: string;
  cupo: number;
  fechaInicio: string;
}

export interface NuevaInscripcion {
  nombre: string;
  email: string;
}

export interface ApiEnvelope<T> {
  success: boolean;
  data?: T;
  error?: { code: string; message: string };
}
