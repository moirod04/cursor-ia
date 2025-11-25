import { render, screen, waitFor } from '@testing-library/react';
import { AuthProvider, useAuth } from '../auth-context';
import { login, register } from '../../services/auth-service';
import { act } from 'react-dom/test-utils';

jest.mock('../../services/auth-service');

const TestComponent = () => {
  const { user, isAuthenticated, login: loginFn, register: registerFn, logout } = useAuth();

  return (
    <div>
      <div data-testid="user">{user ? user.name : 'No user'}</div>
      <div data-testid="authenticated">{isAuthenticated ? 'true' : 'false'}</div>
      <button onClick={() => loginFn('test@test.com', 'password')}>Login</button>
      <button onClick={() => registerFn('test@test.com', 'password', 'Test')}>Register</button>
      <button onClick={logout}>Logout</button>
    </div>
  );
};

describe('AuthContext', () => {
  beforeEach(() => {
    localStorage.clear();
    jest.clearAllMocks();
  });

  it('debe proporcionar valores iniciales cuando no hay usuario autenticado', () => {
    render(
      <AuthProvider>
        <TestComponent />
      </AuthProvider>
    );

    expect(screen.getByTestId('user')).toHaveTextContent('No user');
    expect(screen.getByTestId('authenticated')).toHaveTextContent('false');
  });

  it('debe restaurar el usuario desde localStorage', () => {
    const mockUser = { id: 1, email: 'test@test.com', name: 'Test User' };
    localStorage.setItem('token', 'test-token');
    localStorage.setItem('user', JSON.stringify(mockUser));

    render(
      <AuthProvider>
        <TestComponent />
      </AuthProvider>
    );

    expect(screen.getByTestId('user')).toHaveTextContent('Test User');
    expect(screen.getByTestId('authenticated')).toHaveTextContent('true');
  });

  it('debe permitir iniciar sesión', async () => {
    const mockResponse = {
      token: 'test-token',
      user: { id: 1, email: 'test@test.com', name: 'Test User' },
    };

    (login as jest.Mock).mockResolvedValue(mockResponse);

    render(
      <AuthProvider>
        <TestComponent />
      </AuthProvider>
    );

    const loginButton = screen.getByText('Login');
    
    await act(async () => {
      loginButton.click();
    });

    await waitFor(() => {
      expect(screen.getByTestId('user')).toHaveTextContent('Test User');
      expect(localStorage.getItem('token')).toBe('test-token');
    });
  });

  it('debe permitir cerrar sesión', () => {
    localStorage.setItem('token', 'test-token');
    localStorage.setItem('user', JSON.stringify({ id: 1, email: 'test@test.com', name: 'Test' }));

    render(
      <AuthProvider>
        <TestComponent />
      </AuthProvider>
    );

    const logoutButton = screen.getByText('Logout');
    
    act(() => {
      logoutButton.click();
    });

    expect(screen.getByTestId('user')).toHaveTextContent('No user');
    expect(localStorage.getItem('token')).toBeNull();
  });
});

