import pino from 'pino';
import request from 'supertest';
import { describe, expect, it } from 'vitest';
import { createApp } from '../src/app.ts';

const origin = 'http://localhost:4200';
const app = createApp({
  origin,
  logger: pino({ level: 'silent' }),
  isReady: () => false,
  trustLoopbackProxy: false,
});

describe('Saúde da API', () => {
  it('informa que o processo está vivo e inclui Request ID', async () => {
    await request(app)
      .get('/api/v1/health')
      .expect('Cache-Control', 'no-store')
      .expect('X-Request-ID', /^[a-f0-9-]{36}$/)
      .expect(200, { status: 'ok' });
  });

  it('responde 503 enquanto a API não está pronta', async () => {
    await request(app)
      .get('/api/v1/ready')
      .expect(503, { status: 'unavailable' });
  });

  it('permite somente a origem configurada', async () => {
    await request(app)
      .get('/api/v1/health')
      .set('Origin', origin)
      .expect('Access-Control-Allow-Origin', origin);
    const response = await request(app)
      .get('/api/v1/health')
      .set('Origin', 'https://outro.example');
    expect(response.headers['access-control-allow-origin']).not.toBe(
      'https://outro.example',
    );
  });

  it('identifica uma rota inexistente', async () => {
    const response = await request(app).get('/api/v1/ausente').expect(404);
    expect(response.body).toEqual({
      code: 'NOT_FOUND',
      requestId: response.headers['x-request-id'],
    });
  });
});
