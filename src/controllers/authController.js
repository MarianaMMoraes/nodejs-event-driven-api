import logger from '../utils/logger.js';

export class AuthController {
  constructor(authService) {
    this.authService = authService;
  }

  login = async (req, res, next) => {
    try {
      const result = await this.authService.login(req.body);
      res.json(result);
    } catch (error) {
      logger.error('Authentication error: %o', error);
      next(error);
    }
  };
}
