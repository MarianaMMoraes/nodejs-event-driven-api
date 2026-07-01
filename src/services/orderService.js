import { OrderRepository } from '../repositories/orderRepository.js';
import { eventBus } from '../events/eventBus.js';
import { OrderEvents } from '../events/orderEvents.js';

const validStatuses = ['pending', 'paid', 'cancelled', 'shipped'];

export class OrderService {
  constructor() {
    this.repository = new OrderRepository();
  }

  async createOrder(payload) {
    const order = {
      customerName: payload.customerName,
      items: payload.items,
      total: payload.total,
      status: 'pending',
    };

    const createdOrder = await this.repository.create(order);
    eventBus.publish(OrderEvents.CREATED, createdOrder);

    return createdOrder;
  }

  async getOrderById(orderId) {
    return this.repository.findById(orderId);
  }

  async listOrders() {
    return this.repository.findAll();
  }

  async updateStatus(orderId, status) {
    if (!validStatuses.includes(status)) {
      const error = new Error('Invalid order status');
      error.statusCode = 400;
      throw error;
    }

    const order = await this.repository.findById(orderId);
    if (!order) {
      const error = new Error('Order not found');
      error.statusCode = 404;
      throw error;
    }

    if (order.status === 'cancelled') {
      const error = new Error('Cannot update a cancelled order');
      error.statusCode = 409;
      throw error;
    }

    const updatedOrder = await this.repository.update(orderId, { status });

    if (status === 'paid') {
      eventBus.publish(OrderEvents.PAID, updatedOrder);
    }
    if (status === 'shipped') {
      eventBus.publish(OrderEvents.SHIPPED, updatedOrder);
    }

    return updatedOrder;
  }

  async cancelOrder(orderId) {
    const order = await this.repository.findById(orderId);
    if (!order) {
      const error = new Error('Order not found');
      error.statusCode = 404;
      throw error;
    }

    if (order.status === 'cancelled') {
      return order;
    }

    const cancelledOrder = await this.repository.update(orderId, { status: 'cancelled' });
    eventBus.publish(OrderEvents.CANCELLED, cancelledOrder);
    return cancelledOrder;
  }
}
