import { useState, type FormEvent } from 'react';
import { tallerApi } from '../services/tallerApi';
import type { NuevoTaller } from '../types/taller';
import { parseDateDisplayToISO } from '../utils/date';

interface TallerFormProps {
  onCreated: () => Promise<void>;
}

interface TallerFormValues extends Omit<NuevoTaller, 'cupo'> {
  cupo: string;
}

const emptyForm: TallerFormValues = { nombre: '', descripcion: '', cupo: '1', fechaInicio: '' };

export function TallerForm({ onCreated }: TallerFormProps) {
  const [form, setForm] = useState(emptyForm);
  const [submitting, setSubmitting] = useState(false);
  const [feedback, setFeedback] = useState('');
  const [error, setError] = useState('');

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const cupo = Number(form.cupo);
    const fechaInicio = parseDateDisplayToISO(form.fechaInicio);
    if (!form.nombre.trim() || !form.descripcion.trim()) {
      setError('Completá el nombre y la descripción del taller.');
      return;
    }
    if (!Number.isInteger(cupo) || cupo <= 0) {
      setError('El cupo debe ser un número entero mayor que cero.');
      return;
    }
    if (!fechaInicio) {
      setError('Ingresá una fecha válida con el formato DD/MM/AAAA.');
      return;
    }
    setSubmitting(true);
    setError('');
    setFeedback('');
    try {
      await tallerApi.crear({ nombre: form.nombre.trim(), descripcion: form.descripcion.trim(), cupo, fechaInicio });
      setForm(emptyForm);
      setFeedback('Taller creado.');
      await onCreated();
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : 'No se pudo crear el taller.');
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <form className="workshop-form" onSubmit={handleSubmit} noValidate>
      <label>Nombre<input required value={form.nombre} onChange={(event) => setForm({ ...form, nombre: event.target.value })} /></label>
      <label>Descripción<textarea required rows={3} value={form.descripcion} onChange={(event) => setForm({ ...form, descripcion: event.target.value })} /></label>
      <div className="form-row">
        <label>Cupo<input required type="number" min="1" step="1" value={form.cupo} onChange={(event) => setForm({ ...form, cupo: event.target.value })} /></label>
        <label>Fecha de inicio<input required type="text" inputMode="numeric" maxLength={10} placeholder="DD/MM/AAAA" value={form.fechaInicio} onChange={(event) => setForm({ ...form, fechaInicio: event.target.value })} /></label>
      </div>
      {error && <p className="form-error" role="alert">{error}</p>}
      {feedback && <p className="form-success" role="status">{feedback}</p>}
      <button className="button button-primary" type="submit" disabled={submitting}>
        {submitting ? 'Creando…' : 'Crear taller'}
      </button>
    </form>
  );
}
