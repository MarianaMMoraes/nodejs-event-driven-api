import logger from '../utils/logger.js';

export const inventoryListener = async (order) => {
  logger.info('InventoryService: updating inventory for order %s', order.id);
};
