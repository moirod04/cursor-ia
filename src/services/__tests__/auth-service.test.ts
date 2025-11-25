import { login, register } from '../auth-service';
import { api } from '../api';

jest.mock('../api');

describe('Auth Service', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  describe('login', () => {
    it('debe llamar a la API con los datos correctos', async () => {
      const mockResponse = {
        data: {
          token: 'test-token',
          user: {
            id: 1,
            email: 'test@test.com',
            name: 'Test User',
          },
        },
      };

      (api.post as jest.Mock).mockResolvedValue(mockResponse);

      const result = await login('test@test.com', 'password123');

      expect(api.post).toHaveBeenCalledWith('/auth/login', {
        email: 'test@test.com',
        password: 'password123',
      });
      expect(result).toEqual(mockResponse.data);
    });
  });

  describe('register', () => {
    it('debe llamar a la API con los datos correctos', async () => {
      const mockResponse = {
        data: {
          token: 'test-token',
          user: {
            id: 1,
            email: 'test@test.com',
            name: 'Test User',
          },
        },
      };

      (api.post as jest.Mock).mockResolvedValue(mockResponse);

      const result = await register('test@test.com', 'password123', 'Test User');

      expect(api.post).toHaveBeenCalledWith('/auth/register', {
        email: 'test@test.com',
        password: 'password123',
        name: 'Test User',
      });
      expect(result).toEqual(mockResponse.data);
    });
  });
});

