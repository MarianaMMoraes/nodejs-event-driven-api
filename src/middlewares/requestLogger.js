import logger from '../utils/logger.js';

export const requestLogger = (req, res, next) => {
  logger.info('%s %s %s', req.method, req.originalUrl, req.ip);
  next();
};
