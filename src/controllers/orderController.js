import logger from '../utils/logger.js';

export class OrderController {
  constructor(orderService) {
    this.orderService = orderService;
  }

  createOrder = async (req, res, next) => {
    try {
      const createdOrder = await this.orderService.createOrder(req.body);
      res.status(201).json({ data: createdOrder });
    } catch (error) {
      logger.error('Error creating order: %o', error);
      next(error);
    }
  };

  getOrder = async (req, res, next) => {
    try {
      const order = await this.orderService.getOrderById(req.params.id);
      if (!order) {
        return res.status(404).json({ message: 'Order not found' });
      }
      res.json({ data: order });
    } catch (error) {
      logger.error('Error getting order: %o', error);
      next(error);
    }
  };

  listOrders = async (req, res, next) => {
    try {
      const orders = await this.orderService.listOrders();
      res.json({ data: orders });
    } catch (error) {
      logger.error('Error listing orders: %o', error);
      next(error);
    }
  };

  updateOrderStatus = async (req, res, next) => {
    try {
      const updatedOrder = await this.orderService.updateStatus(req.params.id, req.body.status);
      res.json({ data: updatedOrder });
    } catch (error) {
      logger.error('Error updating order status: %o', error);
      next(error);
    }
  };

  cancelOrder = async (req, res, next) => {
    try {
      const cancelledOrder = await this.orderService.cancelOrder(req.params.id);
      res.json({ data: cancelledOrder });
    } catch (error) {
      logger.error('Error cancelling order: %o', error);
      next(error);
    }
  };
}
