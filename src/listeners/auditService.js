import logger from '../utils/logger.js';

export const auditListener = async (order) => {
  logger.info('AuditService: recording audit trail for order %s', order.id);
};
