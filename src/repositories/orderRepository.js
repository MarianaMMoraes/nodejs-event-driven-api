import { randomUUID } from 'node:crypto';

const orders = new Map();

export class OrderRepository {
  async create(order) {
    const id = randomUUID();
    const createdOrder = { ...order, id, createdAt: new Date().toISOString() };
    orders.set(id, createdOrder);
    return createdOrder;
  }

  async findById(id) {
    return orders.get(id) ?? null;
  }

  async update(id, updates) {
    const existing = orders.get(id);
    if (!existing) {
      return null;
    }
    const updated = { ...existing, ...updates, updatedAt: new Date().toISOString() };
    orders.set(id, updated);
    return updated;
  }

  async findAll() {
    return Array.from(orders.values());
  }

  async delete(id) {
    return orders.delete(id);
  }
}
