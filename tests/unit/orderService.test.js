import { OrderService } from '../../src/services/orderService.js';

describe('OrderService', () => {
  let service;

  beforeEach(() => {
    service = new OrderService();
  });

  it('should create an order with pending status', async () => {
    const payload = {
      customerName: 'Maria',
      items: [{ productId: 'prod-1', quantity: 2 }],
      total: 150,
    };

    const order = await service.createOrder(payload);

    expect(order).toHaveProperty('id');
    expect(order.status).toBe('pending');
    expect(order.customerName).toBe('Maria');
  });

  it('should update status to paid and publish event', async () => {
    const payload = {
      customerName: 'Carlos',
      items: [{ productId: 'prod-2', quantity: 1 }],
      total: 200,
    };

    const order = await service.createOrder(payload);
    const updated = await service.updateStatus(order.id, 'paid');

    expect(updated.status).toBe('paid');
    expect(updated.id).toBe(order.id);
  });

  it('should cancel order successfully', async () => {
    const payload = {
      customerName: 'Paulo',
      items: [{ productId: 'prod-3', quantity: 4 }],
      total: 500,
    };

    const order = await service.createOrder(payload);
    const cancelled = await service.cancelOrder(order.id);

    expect(cancelled.status).toBe('cancelled');
  });
});
