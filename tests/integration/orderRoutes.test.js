import request from 'supertest';
import app from '../../src/app.js';

describe('Order routes', () => {
  it('should create and retrieve an order', async () => {
    const createResponse = await request(app)
      .post('/api/v1/orders')
      .send({
        customerName: 'Ana Silva',
        items: [{ productId: 'p1', quantity: 2 }],
        total: 120,
      })
      .expect(201);

    expect(createResponse.body.data).toHaveProperty('id');
    const orderId = createResponse.body.data.id;

    const getResponse = await request(app).get(`/api/v1/orders/${orderId}`).expect(200);
    expect(getResponse.body.data.id).toBe(orderId);
  });

  it('should return 404 for unknown order', async () => {
    await request(app).get('/api/v1/orders/unknown-id').expect(404);
  });
});
