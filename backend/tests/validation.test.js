import request from 'supertest';
import { app } from '../src/app.js';

describe('validaciones HTTP sin base de datos', () => {
  test('rechaza cupos no enteros positivos y fecha con formato incorrecto', async () => {
    for (const cupo of [0, -2, 1.2]) {
      const response = await request(app).post('/api/talleres').send({ nombre: 'Taller', descripcion: 'Descripción', cupo, fechaInicio: '2027-03-10' });
      expect(response.status).toBe(400);
      expect(response.body.error.code).toBe('VALIDATION_ERROR');
    }
    const date = await request(app).post('/api/talleres').send({ nombre: 'Taller', descripcion: 'Descripción', cupo: 1, fechaInicio: '2027-02-30' });
    expect(date.status).toBe(400);
  });

  test('rechaza campos ausentes, adicionales y emails inválidos', async () => {
    expect((await request(app).post('/api/talleres').send({})).status).toBe(400);
    expect((await request(app).post('/api/talleres').send({ nombre: 'A', descripcion: 'B', cupo: 1, fechaInicio: '2027-01-01', inscriptos: [] })).status).toBe(400);
    const response = await request(app).post('/api/talleres/000000000000000000000001/inscripciones').send({ nombre: 'Ana', email: 'incorrecto' });
    expect(response.status).toBe(400);
  });

  test('devuelve errores consistentes para rutas inexistentes e ids mal formados', async () => {
    const unknown = await request(app).get('/no-existe');
    expect(unknown.status).toBe(404);
    expect(unknown.body).toEqual({ success: false, error: { code: 'NOT_FOUND', message: 'La ruta solicitada no existe.' } });
    const badId = await request(app).post('/api/talleres/id-invalido/inscripciones').send({ nombre: 'Ana', email: 'ana@example.com' });
    expect(badId.status).toBe(400);
  });

  test('permite preflight del origen local del frontend', async () => {
    const response = await request(app).options('/api/talleres').set('Origin', 'http://localhost:5173');
    expect(response.status).toBe(204);
    expect(response.headers['access-control-allow-origin']).toBe('http://localhost:5173');
    expect(response.headers['access-control-allow-methods']).toContain('POST');
  });

  test('no habilita orígenes web no configurados', async () => {
    const response = await request(app).options('/api/talleres').set('Origin', 'https://example.invalid');
    expect(response.headers['access-control-allow-origin']).toBeUndefined();
  });
});
