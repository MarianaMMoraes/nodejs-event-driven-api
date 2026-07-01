import request from 'supertest';
import app from '../../src/app.js';

describe('Health check endpoint', () => {
  it('should return status ok', async () => {
    const response = await request(app).get('/api/v1/health').expect(200);
    expect(response.body).toEqual(expect.objectContaining({ status: 'ok' }));
  });
});
