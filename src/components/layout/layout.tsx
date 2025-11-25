import { ReactNode } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/auth-context';
import './layout.scss';

interface ILayoutProps {
  children: ReactNode;
}

export const Layout = ({ children }: ILayoutProps) => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <div className="layout">
      <aside className="sidebar">
        <div className="sidebar-header">
          <h2>Administrador</h2>
        </div>
        <nav className="sidebar-nav">
          <Link to="/dashboard" className="nav-item">
            <span className="nav-icon">📊</span>
            Dashboard
          </Link>
          <Link to="/contacts" className="nav-item">
            <span className="nav-icon">👥</span>
            Contactos
          </Link>
          <Link to="/products" className="nav-item">
            <span className="nav-icon">📦</span>
            Productos
          </Link>
          <Link to="/shipping-zones" className="nav-item">
            <span className="nav-icon">🚚</span>
            Zonas de Envío
          </Link>
          <Link to="/promotions" className="nav-item">
            <span className="nav-icon">🎁</span>
            Promociones
          </Link>
        </nav>
      </aside>
      <main className="main-content">
        <header className="header">
          <div className="header-content">
            <h1>Panel de Administración</h1>
            <div className="user-menu">
              <span className="user-name">{user?.name}</span>
              <button onClick={handleLogout} className="logout-btn">
                Cerrar Sesión
              </button>
            </div>
          </div>
        </header>
        <div className="content">{children}</div>
      </main>
    </div>
  );
};

