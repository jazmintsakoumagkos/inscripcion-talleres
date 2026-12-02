import mongoose from 'mongoose';
import request from 'supertest';
import 'dotenv/config';
import { app } from '../src/app.js';
import { Taller } from '../src/models/Taller.js';
import { connectDatabase, disconnectDatabase } from '../src/config/database.js';

const testUri = process.env.MONGODB_TEST_URI;
const productionUri = process.env.MONGODB_URI;

function databaseFromUri(uri) {
  try { return new URL(uri).pathname.replace(/^\//, ''); }
  catch { return ''; }
}

async function crearTaller(overrides = {}) {
  const response = await request(app).post('/api/talleres').send({
    nombre: 'Cerámica inicial',
    descripcion: 'Taller introductorio',
    cupo: 3,
    fechaInicio: '2027-03-10',
    ...overrides,
  });
  return response;
}

const integration = testUri ? describe : describe.skip;

integration('API de talleres (integración MongoDB)', () => {
  beforeAll(async () => {
    const databaseName = databaseFromUri(testUri);
    const productionDatabaseName = productionUri ? databaseFromUri(productionUri) : '';
    if (!databaseName || !/(^|[_-])test$/i.test(databaseName) || databaseName === productionDatabaseName) {
      throw new Error('MONGODB_TEST_URI debe apuntar a una base cuyo nombre termine en "test".');
    }
    if (!productionUri) throw new Error('MONGODB_URI debe estar configurada para verificar que la base de pruebas sea independiente.');
    if (new URL(testUri).hostname !== new URL(productionUri).hostname) {
      throw new Error('MONGODB_TEST_URI debe apuntar al clúster configurado para desarrollo, en una base distinta.');
    }
    await connectDatabase(testUri);
  });

  beforeEach(async () => {
    await Taller.deleteMany({});
  });

  afterAll(async () => {
    if (mongoose.connection.readyState === 1) {
      await mongoose.connection.dropDatabase();
      await disconnectDatabase();
    }
  });

  test('crea un taller válido con cupo y lista de inscriptos vacía', async () => {
    const response = await crearTaller();
    expect(response.status).toBe(201);
    expect(response.body).toMatchObject({ success: true, data: { nombre: 'Cerámica inicial', cupo: 3, inscriptos: [], lugaresDisponibles: 3 } });
  });

  test.each([0, -1, 1.5, '3'])('rechaza cupo inválido: %p', async (cupo) => {
    const response = await crearTaller({ cupo });
    expect(response.status).toBe(400);
    expect(response.body.error.code).toBe('VALIDATION_ERROR');
  });

  test('rechaza campos requeridos ausentes, fechas inválidas y propiedades inesperadas', async () => {
    expect((await request(app).post('/api/talleres').send({})).status).toBe(400);
    expect((await crearTaller({ fechaInicio: '2027-02-30' })).status).toBe(400);
    expect((await crearTaller({ inscriptos: [] })).status).toBe(400);
  });

  test('lista todos los talleres y disponibilidad calculada excluyendo los completos', async () => {
    const disponible = await crearTaller({ cupo: 2 });
    const completo = await crearTaller({ nombre: 'Dibujo', cupo: 1 });
    await request(app).post(`/api/talleres/${completo.body.data._id}/inscripciones`).send({ nombre: 'Luis', email: 'luis@example.com' });

    const todos = await request(app).get('/api/talleres');
    const abiertos = await request(app).get('/api/talleres/disponibles');
    expect(todos.status).toBe(200);
    expect(todos.body.data).toHaveLength(2);
    expect(abiertos.status).toBe(200);
    expect(abiertos.body.data).toHaveLength(1);
    expect(abiertos.body.data[0]).toMatchObject({ _id: disponible.body.data._id, lugaresDisponibles: 2 });
  });

  test('devuelve lista vacía cuando no quedan talleres disponibles', async () => {
    const workshop = await crearTaller({ cupo: 1 });
    await request(app).post(`/api/talleres/${workshop.body.data._id}/inscripciones`).send({ nombre: 'Luis', email: 'luis@example.com' });
    const response = await request(app).get('/api/talleres/disponibles');
    expect(response.status).toBe(200);
    expect(response.body.data).toEqual([]);
  });

  test('permite la última plaza y después rechaza nuevas inscripciones', async () => {
    const workshop = await crearTaller({ cupo: 1 });
    const url = `/api/talleres/${workshop.body.data._id}/inscripciones`;
    expect((await request(app).post(url).send({ nombre: 'Ana', email: 'ana@example.com' })).status).toBe(201);
    const full = await request(app).post(url).send({ nombre: 'Sol', email: 'sol@example.com' });
    expect(full.status).toBe(409);
    expect(full.body.error.code).toBe('WORKSHOP_FULL');
    expect(await Taller.countDocuments({ _id: workshop.body.data._id, $expr: { $gt: [{ $size: '$inscriptos' }, '$cupo'] } })).toBe(0);
  });

  test('normaliza emails para detectar duplicados con diferencias de espacios o mayúsculas', async () => {
    const workshop = await crearTaller();
    const url = `/api/talleres/${workshop.body.data._id}/inscripciones`;
    expect((await request(app).post(url).send({ nombre: 'Ana', email: ' Ana@Example.com ' })).status).toBe(201);
    const duplicate = await request(app).post(url).send({ nombre: 'Ana 2', email: 'ana@example.COM' });
    expect(duplicate.status).toBe(409);
    expect(duplicate.body.error.code).toBe('EMAIL_ALREADY_REGISTERED');
    expect((await Taller.findById(workshop.body.data._id).lean()).inscriptos[0].email).toBe('ana@example.com');
  });

  test('impide sobrecupo bajo inscripciones simultáneas', async () => {
    const workshop = await crearTaller({ cupo: 1 });
    const url = `/api/talleres/${workshop.body.data._id}/inscripciones`;
    const responses = await Promise.all([
      request(app).post(url).send({ nombre: 'Ana', email: 'ana@example.com' }),
      request(app).post(url).send({ nombre: 'Sol', email: 'sol@example.com' }),
    ]);
    expect(responses.map(({ status }) => status).sort()).toEqual([201, 409]);
    const persisted = await Taller.findById(workshop.body.data._id).lean();
    expect(persisted.inscriptos).toHaveLength(1);
    expect(persisted.inscriptos.length).toBeLessThanOrEqual(persisted.cupo);
  });

  test('rechaza payloads inválidos y devuelve 404 para taller inexistente', async () => {
    const workshop = await crearTaller();
    const badEmail = await request(app).post(`/api/talleres/${workshop.body.data._id}/inscripciones`).send({ nombre: 'Ana', email: 'no-es-email' });
    expect(badEmail.status).toBe(400);
    const absent = await request(app).post('/api/talleres/000000000000000000000001/inscripciones').send({ nombre: 'Ana', email: 'ana@example.com' });
    expect(absent.status).toBe(404);
    expect(absent.body.error.code).toBe('TALLER_NOT_FOUND');
  });

  test('cancela una inscripción normalizando el email y libera un lugar', async () => {
    const workshop = await crearTaller({ cupo: 1 });
    const base = `/api/talleres/${workshop.body.data._id}/inscripciones`;
    await request(app).post(base).send({ nombre: 'Ana', email: 'ana@example.com' });
    const response = await request(app).delete(`${base}/%20ANA%40EXAMPLE.COM%20`);
    expect(response.status).toBe(200);
    expect(response.body.data.message).toBe('La inscripción fue cancelada.');
    expect(response.body.data.taller.lugaresDisponibles).toBe(1);
    expect((await Taller.findById(workshop.body.data._id).lean()).inscriptos).toHaveLength(0);
  });

  test('distingue taller inexistente de inscripción inexistente al cancelar', async () => {
    const workshop = await crearTaller();
    const base = `/api/talleres/${workshop.body.data._id}/inscripciones`;
    const missingRegistration = await request(app).delete(`${base}/nadie%40example.com`);
    const missingWorkshop = await request(app).delete('/api/talleres/000000000000000000000001/inscripciones/nadie%40example.com');
    expect(missingRegistration.status).toBe(404);
    expect(missingRegistration.body.error.code).toBe('REGISTRATION_NOT_FOUND');
    expect(missingWorkshop.status).toBe(404);
    expect(missingWorkshop.body.error.code).toBe('TALLER_NOT_FOUND');
  });

  test('responde JSON consistente y no expone errores internos', async () => {
    const response = await request(app).get('/ruta-inexistente');
    expect(response.status).toBe(404);
    expect(response.body).toEqual({ success: false, error: { code: 'NOT_FOUND', message: 'La ruta solicitada no existe.' } });
  });
});
