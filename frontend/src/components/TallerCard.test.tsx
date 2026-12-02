import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { TallerCard } from './TallerCard';
import { tallerApi } from '../services/tallerApi';
import type { Taller } from '../types/taller';

vi.mock('../services/tallerApi', () => ({
  tallerApi: { listar: vi.fn(), crear: vi.fn(), inscribir: vi.fn(), cancelar: vi.fn() },
}));

const openWorkshop: Taller = {
  _id: 'taller-1', nombre: 'Cerámica', descripcion: 'Introducción', cupo: 2,
  fechaInicio: '2027-03-10T00:00:00.000Z', inscriptos: [], lugaresDisponibles: 2,
};

describe('TallerCard', () => {
  it('confirma una inscripción solo después de que la API responde', async () => {
    vi.mocked(tallerApi.inscribir).mockResolvedValue({ ...openWorkshop, lugaresDisponibles: 1 });
    const onChanged = vi.fn().mockResolvedValue(undefined);
    render(<TallerCard taller={openWorkshop} onChanged={onChanged} />);
    expect(screen.getByText('10/03/2027')).toBeInTheDocument();
    fireEvent.change(screen.getByLabelText('Nombre'), { target: { value: 'Ana Pérez' } });
    fireEvent.change(screen.getByLabelText('Correo electrónico'), { target: { value: 'ana@example.com' } });
    fireEvent.click(screen.getByRole('button', { name: 'Inscribir' }));
    expect(await screen.findByRole('status')).toHaveTextContent('Inscripción confirmada.');
    expect(tallerApi.inscribir).toHaveBeenCalledWith('taller-1', { nombre: 'Ana Pérez', email: 'ana@example.com' });
    expect(onChanged).toHaveBeenCalledOnce();
  });

  it('rechaza un correo inválido y muestra un mensaje en español', async () => {
    render(<TallerCard taller={openWorkshop} onChanged={vi.fn().mockResolvedValue(undefined)} />);
    fireEvent.change(screen.getByLabelText('Nombre'), { target: { value: 'Ana Pérez' } });
    fireEvent.change(screen.getByLabelText('Correo electrónico'), { target: { value: 'correo-inválido' } });
    fireEvent.click(screen.getByRole('button', { name: 'Inscribir' }));
    expect(await screen.findByRole('alert')).toHaveTextContent('Ingresá un correo electrónico válido.');
    expect(tallerApi.inscribir).not.toHaveBeenCalled();
  });

  it('cancela una inscripción existente y muestra la confirmación del servidor', async () => {
    const participant = { nombre: 'Ana Pérez', email: 'ana@example.com' };
    vi.mocked(tallerApi.cancelar).mockResolvedValue({ message: 'La inscripción fue cancelada.', taller: openWorkshop });
    const fullWorkshop = { ...openWorkshop, cupo: 1, lugaresDisponibles: 0, inscriptos: [participant] };
    const onChanged = vi.fn().mockResolvedValue(undefined);
    render(<TallerCard taller={fullWorkshop} onChanged={onChanged} />);
    fireEvent.click(screen.getByRole('button', { name: 'Cancelar' }));
    expect(await screen.findByRole('status')).toHaveTextContent('La inscripción fue cancelada.');
    expect(tallerApi.cancelar).toHaveBeenCalledWith('taller-1', 'ana@example.com');
    expect(onChanged).toHaveBeenCalledOnce();
  });
});
