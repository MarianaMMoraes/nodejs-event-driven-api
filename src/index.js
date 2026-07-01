import http from 'node:http';
import app from './app.js';
import { config } from './config/index.js';
import logger from './utils/logger.js';
import { registerEventListeners } from './events/subscriber.js';

const server = http.createServer(app);
let shuttingDown = false;

registerEventListeners();

const shutdown = (signal) => {
  if (shuttingDown) {
    return;
  }

  shuttingDown = true;
  logger.info('Graceful shutdown initiated (%s)', signal);
  server.close((error) => {
    if (error) {
      logger.error('Error closing server: %o', error);
      process.exit(1);
    }

    logger.info('Server closed cleanly');
    process.exit(0);
  });
};

process.on('SIGINT', () => shutdown('SIGINT'));
process.on('SIGTERM', () => shutdown('SIGTERM'));
process.on('uncaughtException', (error) => {
  logger.error('Uncaught exception: %o', error);
  shutdown('uncaughtException');
});
process.on('unhandledRejection', (reason) => {
  logger.error('Unhandled rejection: %o', reason);
  shutdown('unhandledRejection');
});

server.listen(config.port, () => {
  logger.info('Server started on port %s in %s mode', config.port, config.env);
});
