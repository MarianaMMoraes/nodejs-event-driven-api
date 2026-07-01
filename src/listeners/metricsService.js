import logger from '../utils/logger.js';

export const metricsListener = async (order) => {
  logger.info('MetricsService: capturing metrics for order %s', order.id);
};
