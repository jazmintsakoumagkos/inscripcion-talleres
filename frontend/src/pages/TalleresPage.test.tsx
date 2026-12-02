import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { TalleresPage } from './TalleresPage';
import { tallerApi } from '../services/tallerApi';
import type { Taller } from '../types/taller';

vi.mock('../services/tallerApi', () => ({
  tallerApi: { listar: vi.fn(), crear: vi.fn(), inscribir: vi.fn(), cancelar: vi.fn() },
}));

const sample: Taller = {
  _id: 'taller-1',
  nombre: 'Cerámica inicial',
  descripcion: 'Modelado manual para principiantes.',
  cupo: 8,
  fechaInicio: '2027-03-10T00:00:00.000Z',
  inscriptos: [],
  lugaresDisponibles: 8,
};

describe('TalleresPage', () => {
  beforeEach(() => vi.resetAllMocks());

  it('muestra carga y después los talleres con lugares disponibles', async () => {
    let resolveList!: (talleres: Taller[]) => void;
    vi.mocked(tallerApi.listar).mockReturnValue(new Promise((resolve) => { resolveList = resolve; }));
    render(<TalleresPage />);
    expect(screen.getByRole('status')).toHaveTextContent('Cargando talleres');
    resolveList([sample]);
    expect(await screen.findByRole('heading', { name: 'Cerámica inicial' })).toBeInTheDocument();
    expect(screen.getByLabelText('8 lugares disponibles de 8')).toBeInTheDocument();
    expect(screen.getByText('Disponible')).toBeInTheDocument();
  });

  it('muestra el estado vacío cuando la API devuelve una lista sin resultados', async () => {
    vi.mocked(tallerApi.listar).mockResolvedValue([]);
    render(<TalleresPage />);
    expect(await screen.findByText('Todavía no hay talleres en la agenda.')).toBeInTheDocument();
  });

  it('permite reintentar la carga después de un error', async () => {
    vi.mocked(tallerApi.listar)
      .mockRejectedValueOnce(new Error('No se pudo conectar con el servidor.'))
      .mockResolvedValueOnce([sample]);
    render(<TalleresPage />);
    expect(await screen.findByRole('alert')).toHaveTextContent('No se pudo conectar');
    fireEvent.click(screen.getByRole('button', { name: 'Reintentar' }));
    expect(await screen.findByRole('heading', { name: 'Cerámica inicial' })).toBeInTheDocument();
    await waitFor(() => expect(tallerApi.listar).toHaveBeenCalledTimes(2));
  });

  it('envía el formulario para crear un taller y actualiza la agenda tras confirmación', async () => {
    vi.mocked(tallerApi.listar).mockResolvedValueOnce([]).mockResolvedValueOnce([sample]);
    vi.mocked(tallerApi.crear).mockResolvedValue(sample);
    render(<TalleresPage />);
    await screen.findByText('Todavía no hay talleres en la agenda.');

    fireEvent.change(screen.getByLabelText('Nombre'), { target: { value: 'Cerámica inicial' } });
    fireEvent.change(screen.getByLabelText('Descripción'), { target: { value: 'Modelado para principiantes' } });
    const cupoInput = screen.getByLabelText('Cupo');
    fireEvent.change(cupoInput, { target: { value: '0' } });
    fireEvent.change(cupoInput, { target: { value: '' } });
    fireEvent.change(cupoInput, { target: { value: '8' } });
    fireEvent.change(screen.getByLabelText('Fecha de inicio'), { target: { value: '10/03/2027' } });
    fireEvent.click(screen.getByRole('button', { name: 'Crear taller' }));

    await screen.findByRole('heading', { name: 'Cerámica inicial' });
    expect(tallerApi.crear).toHaveBeenCalledWith({ nombre: 'Cerámica inicial', descripcion: 'Modelado para principiantes', cupo: 8, fechaInicio: '2027-03-10' });
  });

  it('rechaza cupos no enteros o fechas inválidas con mensajes en español', async () => {
    vi.mocked(tallerApi.listar).mockResolvedValue([]);
    render(<TalleresPage />);
    await screen.findByText('Todavía no hay talleres en la agenda.');
    fireEvent.change(screen.getByLabelText('Nombre'), { target: { value: 'Cerámica' } });
    fireEvent.change(screen.getByLabelText('Descripción'), { target: { value: 'Introducción' } });
    fireEvent.change(screen.getByLabelText('Cupo'), { target: { value: '1.5' } });
    fireEvent.change(screen.getByLabelText('Fecha de inicio'), { target: { value: '31/02/2027' } });
    fireEvent.click(screen.getByRole('button', { name: 'Crear taller' }));
    expect(await screen.findByRole('alert')).toHaveTextContent('El cupo debe ser un número entero mayor que cero.');
    expect(tallerApi.crear).not.toHaveBeenCalled();
    fireEvent.change(screen.getByLabelText('Cupo'), { target: { value: '2' } });
    fireEvent.click(screen.getByRole('button', { name: 'Crear taller' }));
    expect(await screen.findByRole('alert')).toHaveTextContent('Ingresá una fecha válida con el formato DD/MM/AAAA.');
  });
});
