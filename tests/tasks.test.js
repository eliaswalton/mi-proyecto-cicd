const request = require('supertest');
const app = require('../src/app');
const { pool } = require('../src/db/connection');

jest.mock('../src/db/connection', () => ({
  pool: { query: jest.fn() },
  initDB: jest.fn(),
}));

describe('Tasks API', () => {
  beforeEach(() => jest.clearAllMocks());

  test('GET /api/tasks - debe retornar lista de tareas', async () => {
    pool.query.mockResolvedValue({ rows: [{ id: 1, title: 'Test', completed: false }] });
    const res = await request(app).get('/api/tasks');
    expect(res.statusCode).toBe(200);
    expect(res.body.success).toBe(true);
    expect(Array.isArray(res.body.data)).toBe(true);
  });

  test('POST /api/tasks - debe crear una tarea', async () => {
    pool.query.mockResolvedValue({ rows: [{ id: 2, title: 'Nueva tarea', completed: false }] });
    const res = await request(app).post('/api/tasks').send({ title: 'Nueva tarea' });
    expect(res.statusCode).toBe(201);
    expect(res.body.data.title).toBe('Nueva tarea');
  });

  test('POST /api/tasks - debe fallar sin titulo', async () => {
    const res = await request(app).post('/api/tasks').send({});
    expect(res.statusCode).toBe(400);
    expect(res.body.success).toBe(false);
  });

  test('DELETE /api/tasks/:id - debe eliminar tarea', async () => {
    pool.query.mockResolvedValue({ rows: [{ id: 1 }] });
    const res = await request(app).delete('/api/tasks/1');
    expect(res.statusCode).toBe(200);
    expect(res.body.message).toBe('Task deleted');
  });

  test('DELETE /api/tasks/:id - debe retornar 404 si no existe', async () => {
    pool.query.mockResolvedValue({ rows: [] });
    const res = await request(app).delete('/api/tasks/999');
    expect(res.statusCode).toBe(404);
  });

  test('PUT /api/tasks/:id - debe actualizar tarea', async () => {
    pool.query.mockResolvedValue({ rows: [{ id: 1, completed: true }] });
    const res = await request(app).put('/api/tasks/1').send({ completed: true });
    expect(res.statusCode).toBe(200);
    expect(res.body.data.completed).toBe(true);
  });

  test('GET /health - debe retornar status OK', async () => {
    const res = await request(app).get('/health');
    expect(res.statusCode).toBe(200);
    expect(res.body.status).toBe('OK');
  });
});
