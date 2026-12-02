import { useState, type FormEvent } from 'react';
import { tallerApi } from '../services/tallerApi';
import type { NuevaInscripcion, Taller } from '../types/taller';
import { formatISODateForDisplay } from '../utils/date';

interface TallerCardProps {
  taller: Taller;
  onChanged: () => Promise<void>;
}

export function TallerCard({ taller, onChanged }: TallerCardProps) {
  const [nombre, setNombre] = useState('');
  const [email, setEmail] = useState('');
  const [pending, setPending] = useState(false);
  const [error, setError] = useState('');
  const [feedback, setFeedback] = useState('');

  async function handleRegister(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!nombre.trim()) {
      setError('Ingresá el nombre de la persona.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError('Ingresá un correo electrónico válido.');
      return;
    }
    setPending(true);
    setError('');
    setFeedback('');
    try {
      const participant: NuevaInscripcion = { nombre: nombre.trim(), email: email.trim() };
      await tallerApi.inscribir(taller._id, participant);
      setNombre('');
      setEmail('');
      setFeedback('Inscripción confirmada.');
      await onChanged();
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : 'No se pudo completar la inscripción.');
    } finally {
      setPending(false);
    }
  }

  async function handleCancel(participantEmail: string) {
    setPending(true);
    setError('');
    setFeedback('');
    try {
      const result = await tallerApi.cancelar(taller._id, participantEmail);
      setFeedback(result.message);
      await onChanged();
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : 'No se pudo cancelar la inscripción.');
    } finally {
      setPending(false);
    }
  }

  const date = formatISODateForDisplay(taller.fechaInicio);

  return (
    <article className="workshop-card">
      <div className="workshop-card-heading">
        <div>
          <p className="eyebrow">{date}</p>
          <h3>{taller.nombre}</h3>
        </div>
        <span className={`status-pill ${taller.lugaresDisponibles > 0 ? 'status-open' : 'status-full'}`}>
          {taller.lugaresDisponibles > 0 ? 'Disponible' : 'Completo'}
        </span>
      </div>
      <p className="workshop-description">{taller.descripcion}</p>
      <p className="seat-count" aria-label={`${taller.lugaresDisponibles} lugares disponibles de ${taller.cupo}`}>
        <strong>{taller.lugaresDisponibles}</strong> de {taller.cupo} lugares disponibles
      </p>

      {taller.inscriptos.length > 0 && (
        <section className="registrations" aria-label={`Inscriptos en ${taller.nombre}`}>
          <h4>Personas inscriptas</h4>
          <ul>
            {taller.inscriptos.map((participant) => (
              <li key={participant.email}>
                <span><strong>{participant.nombre}</strong><small>{participant.email}</small></span>
                <button type="button" className="button button-quiet" disabled={pending} onClick={() => handleCancel(participant.email)}>
                  Cancelar
                </button>
              </li>
            ))}
          </ul>
        </section>
      )}

      {taller.lugaresDisponibles > 0 && (
        <form className="registration-form" onSubmit={handleRegister} noValidate>
          <h4>Inscribir participante</h4>
          <label>Nombre<input required value={nombre} onChange={(event) => setNombre(event.target.value)} /></label>
          <label>Correo electrónico<input required type="email" value={email} onChange={(event) => setEmail(event.target.value)} /></label>
          <button className="button button-secondary" type="submit" disabled={pending}>
            {pending ? 'Procesando…' : 'Inscribir'}
          </button>
        </form>
      )}
      {error && <p className="form-error" role="alert">{error}</p>}
      {feedback && <p className="form-success" role="status">{feedback}</p>}
    </article>
  );
}
