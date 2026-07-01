import { OrderRepository } from '../../src/repositories/orderRepository.js';

describe('OrderRepository', () => {
  let repository;

  beforeEach(() => {
    repository = new OrderRepository();
  });

  it('should create, find and update an order', async () => {
    const order = await repository.create({ customerName: 'Test', items: [], total: 10, status: 'pending' });
    const found = await repository.findById(order.id);
    expect(found).not.toBeNull();
    expect(found.customerName).toBe('Test');

    const updated = await repository.update(order.id, { status: 'paid' });
    expect(updated.status).toBe('paid');
  });

  it('should return all orders and delete successfully', async () => {
    await repository.create({ customerName: 'User', items: [], total: 5, status: 'pending' });
    const allOrders = await repository.findAll();
    expect(allOrders.length).toBeGreaterThan(0);

    const id = allOrders[0].id;
    const deleted = await repository.delete(id);
    expect(deleted).toBe(true);

    const afterDelete = await repository.findById(id);
    expect(afterDelete).toBeNull();
  });
});
