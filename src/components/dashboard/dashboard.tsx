import { useEffect, useState } from 'react';
import { getStats } from '../../services/stats-service';
import { IStats } from '../../types';
import './dashboard.scss';

export const Dashboard = () => {
  const [stats, setStats] = useState<IStats | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadStats();
  }, []);

  const loadStats = async () => {
    try {
      const data = await getStats();
      setStats(data);
    } catch (error) {
      console.error('Error al cargar estadísticas:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return <div className="loading">Cargando...</div>;
  }

  if (!stats) {
    return <div className="error">Error al cargar estadísticas</div>;
  }

  return (
    <div className="dashboard">
      <h2>Resumen General</h2>
      <div className="stats-grid">
        <div className="stat-card">
          <div className="stat-icon">👥</div>
          <div className="stat-content">
            <h3>Contactos</h3>
            <p className="stat-value">{stats.contacts}</p>
          </div>
        </div>
        <div className="stat-card">
          <div className="stat-icon">📦</div>
          <div className="stat-content">
            <h3>Productos</h3>
            <p className="stat-value">{stats.products}</p>
          </div>
        </div>
        <div className="stat-card">
          <div className="stat-icon">🚚</div>
          <div className="stat-content">
            <h3>Zonas de Envío</h3>
            <p className="stat-value">{stats.shippingZones}</p>
          </div>
        </div>
        <div className="stat-card">
          <div className="stat-icon">🎁</div>
          <div className="stat-content">
            <h3>Promociones</h3>
            <p className="stat-value">{stats.promotions}</p>
          </div>
        </div>
        <div className="stat-card">
          <div className="stat-icon">✅</div>
          <div className="stat-content">
            <h3>Promociones Activas</h3>
            <p className="stat-value">{stats.activePromotions}</p>
          </div>
        </div>
        <div className="stat-card">
          <div className="stat-icon">⚠️</div>
          <div className="stat-content">
            <h3>Productos Bajo Stock</h3>
            <p className="stat-value">{stats.lowStockProducts}</p>
          </div>
        </div>
        <div className="stat-card stat-card-large">
          <div className="stat-icon">💰</div>
          <div className="stat-content">
            <h3>Valor Total de Inventario</h3>
            <p className="stat-value">${stats.totalProductsValue.toFixed(2)}</p>
          </div>
        </div>
      </div>
    </div>
  );
};

