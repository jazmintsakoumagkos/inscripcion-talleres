import { useCallback, useEffect, useState } from 'react';
import { TallerCard } from '../components/TallerCard';
import { TallerForm } from '../components/TallerForm';
import { tallerApi } from '../services/tallerApi';
import type { Taller } from '../types/taller';

export function TalleresPage() {
  const [talleres, setTalleres] = useState<Taller[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const loadWorkshops = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      setTalleres(await tallerApi.listar());
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : 'No se pudieron cargar los talleres.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => { void loadWorkshops(); }, [loadWorkshops]);

  return (
    <main className="app-shell">
      <header className="hero">
        <div className="hero-copy">
          <p className="eyebrow">Centro cultural · Agenda</p>
          <h1>Un lugar para aprender juntos.</h1>
          <p>Explorá los talleres, encontrá tu próximo espacio creativo e inscribite en unos pocos pasos.</p>
        </div>
        <div className="hero-photo">
          <img
            src="https://images.unsplash.com/photo-1771523350488-32af5ba560e6?auto=format&fit=crop&fm=jpg&q=80&w=1100"
            alt=""
            aria-hidden="true"
          />
          <a
            className="hero-attribution"
            href="https://unsplash.com/photos/hands-shaping-clay-on-a-pottery-wheel-_fxvuMucGDs"
            target="_blank"
            rel="noreferrer"
          >
            Foto de Tuan Nguyen · Unsplash
          </a>
        </div>
      </header>

      <section className="create-panel" aria-labelledby="create-title">
        <div className="section-heading">
          <div><p className="eyebrow">Organización</p><h2 id="create-title">Nuevo taller</h2></div>
          <p>Sumá una propuesta a la agenda del centro cultural.</p>
        </div>
        <TallerForm onCreated={loadWorkshops} />
      </section>

      <section className="list-section" aria-labelledby="workshops-title">
        <div className="section-heading list-heading">
          <div><p className="eyebrow">La agenda</p><h2 id="workshops-title">Talleres</h2></div>
          {!loading && !error && <span className="count-label">{talleres.length} {talleres.length === 1 ? 'propuesta' : 'propuestas'}</span>}
        </div>

        {loading && <p className="state-panel" role="status">Cargando talleres…</p>}
        {error && <div className="state-panel state-error" role="alert"><p>{error}</p><button className="button button-secondary" onClick={() => void loadWorkshops()}>Reintentar</button></div>}
        {!loading && !error && talleres.length === 0 && <p className="state-panel">Todavía no hay talleres en la agenda.</p>}
        {!loading && !error && talleres.length > 0 && (
          <div className="workshop-grid">
            {talleres.map((taller) => <TallerCard key={taller._id} taller={taller} onChanged={loadWorkshops} />)}
          </div>
        )}
      </section>
      <footer className="page-footer">Inscripción a talleres <span>·</span> Centro cultural</footer>
    </main>
  );
}
