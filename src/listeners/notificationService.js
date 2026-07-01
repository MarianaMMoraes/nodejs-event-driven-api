import logger from '../utils/logger.js';

export const notificationListener = async (order) => {
  logger.info('NotificationService: sending notification for order %s', order.id);
};
