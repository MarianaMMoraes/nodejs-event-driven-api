import { signToken } from '../utils/jwt.js';

const userStore = {
  id: 'user-1',
  username: 'admin',
  password: 'password123',
};

export class AuthService {
  async login({ username, password }) {
    if (!username || !password) {
      const error = new Error('Username and password are required');
      error.statusCode = 400;
      throw error;
    }

    if (username !== userStore.username || password !== userStore.password) {
      const error = new Error('Invalid credentials');
      error.statusCode = 401;
      throw error;
    }

    const token = signToken({ sub: userStore.id, username: userStore.username });

    return {
      token,
      user: {
        id: userStore.id,
        username: userStore.username,
      },
    };
  }
}
