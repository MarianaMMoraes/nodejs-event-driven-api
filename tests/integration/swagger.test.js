import request from 'supertest';
import app from '../../src/app.js';

describe('Swagger docs route', () => {
  it('should serve swagger UI html', async () => {
    const response = await request(app).get('/api/v1/docs/').expect(200);
    expect(response.text).toContain('Swagger UI');
  });
});
