import { useEffect, useState } from 'react';
import { IPromotion } from '../../types';
import {
  getPromotions,
  createPromotion,
  updatePromotion,
  deletePromotion,
} from '../../services/promotions-service';
import './promotions.scss';

export const Promotions = () => {
  const [promotions, setPromotions] = useState<IPromotion[]>([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [editingPromotion, setEditingPromotion] = useState<IPromotion | null>(null);
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    discount_percentage: '',
    discount_amount: '',
    start_date: '',
    end_date: '',
    active: true,
  });

  useEffect(() => {
    loadPromotions();
  }, []);

  const loadPromotions = async () => {
    try {
      const data = await getPromotions();
      setPromotions(data);
    } catch (error) {
      console.error('Error al cargar promociones:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleOpenModal = (promotion?: IPromotion) => {
    if (promotion) {
      setEditingPromotion(promotion);
      setFormData({
        name: promotion.name || '',
        description: promotion.description || '',
        discount_percentage: promotion.discount_percentage?.toString() || '',
        discount_amount: promotion.discount_amount?.toString() || '',
        start_date: promotion.start_date || '',
        end_date: promotion.end_date || '',
        active: promotion.active === 1,
      });
    } else {
      setEditingPromotion(null);
      setFormData({
        name: '',
        description: '',
        discount_percentage: '',
        discount_amount: '',
        start_date: '',
        end_date: '',
        active: true,
      });
    }
    setShowModal(true);
  };

  const handleCloseModal = () => {
    setShowModal(false);
    setEditingPromotion(null);
    setFormData({
      name: '',
      description: '',
      discount_percentage: '',
      discount_amount: '',
      start_date: '',
      end_date: '',
      active: true,
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const promotionData = {
        name: formData.name,
        description: formData.description || undefined,
        discount_percentage: formData.discount_percentage ? parseFloat(formData.discount_percentage) : undefined,
        discount_amount: formData.discount_amount ? parseFloat(formData.discount_amount) : undefined,
        start_date: formData.start_date || undefined,
        end_date: formData.end_date || undefined,
        active: formData.active ? 1 : 0,
      };

      if (editingPromotion) {
        await updatePromotion(editingPromotion.id, promotionData);
      } else {
        await createPromotion(promotionData);
      }
      handleCloseModal();
      loadPromotions();
    } catch (error) {
      console.error('Error al guardar promoción:', error);
    }
  };

  const handleDelete = async (id: number) => {
    if (confirm('¿Estás seguro de eliminar esta promoción?')) {
      try {
        await deletePromotion(id);
        loadPromotions();
      } catch (error) {
        console.error('Error al eliminar promoción:', error);
      }
    }
  };

  const formatDate = (dateString?: string) => {
    if (!dateString) return '-';
    return new Date(dateString).toLocaleDateString('es-ES');
  };

  if (loading) {
    return <div className="loading">Cargando...</div>;
  }

  return (
    <div className="promotions">
      <div className="page-header">
        <h2>Promociones</h2>
        <button onClick={() => handleOpenModal()} className="btn-primary">
          + Nueva Promoción
        </button>
      </div>

      <div className="table-container">
        <table>
          <thead>
            <tr>
              <th>Nombre</th>
              <th>Descuento</th>
              <th>Fecha Inicio</th>
              <th>Fecha Fin</th>
              <th>Estado</th>
              <th>Acciones</th>
            </tr>
          </thead>
          <tbody>
            {promotions.length === 0 ? (
              <tr>
                <td colSpan={6} className="empty-state">
                  No hay promociones registradas
                </td>
              </tr>
            ) : (
              promotions.map((promotion) => (
                <tr key={promotion.id}>
                  <td>{promotion.name}</td>
                  <td>
                    {promotion.discount_percentage
                      ? `${promotion.discount_percentage}%`
                      : promotion.discount_amount
                      ? `$${promotion.discount_amount.toFixed(2)}`
                      : '-'}
                  </td>
                  <td>{formatDate(promotion.start_date)}</td>
                  <td>{formatDate(promotion.end_date)}</td>
                  <td>
                    <span className={promotion.active === 1 ? 'status-active' : 'status-inactive'}>
                      {promotion.active === 1 ? 'Activa' : 'Inactiva'}
                    </span>
                  </td>
                  <td>
                    <button
                      onClick={() => handleOpenModal(promotion)}
                      className="btn-edit"
                    >
                      Editar
                    </button>
                    <button
                      onClick={() => handleDelete(promotion.id)}
                      className="btn-delete"
                    >
                      Eliminar
                    </button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {showModal && (
        <div className="modal-overlay" onClick={handleCloseModal}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <h3>{editingPromotion ? 'Editar Promoción' : 'Nueva Promoción'}</h3>
            <form onSubmit={handleSubmit}>
              <div className="form-group">
                <label>Nombre *</label>
                <input
                  type="text"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  required
                />
              </div>
              <div className="form-group">
                <label>Descuento Porcentual (%)</label>
                <input
                  type="number"
                  step="0.01"
                  min="0"
                  max="100"
                  value={formData.discount_percentage}
                  onChange={(e) => setFormData({ ...formData, discount_percentage: e.target.value })}
                />
              </div>
              <div className="form-group">
                <label>Descuento Fijo ($)</label>
                <input
                  type="number"
                  step="0.01"
                  min="0"
                  value={formData.discount_amount}
                  onChange={(e) => setFormData({ ...formData, discount_amount: e.target.value })}
                />
              </div>
              <div className="form-group">
                <label>Fecha Inicio</label>
                <input
                  type="date"
                  value={formData.start_date}
                  onChange={(e) => setFormData({ ...formData, start_date: e.target.value })}
                />
              </div>
              <div className="form-group">
                <label>Fecha Fin</label>
                <input
                  type="date"
                  value={formData.end_date}
                  onChange={(e) => setFormData({ ...formData, end_date: e.target.value })}
                />
              </div>
              <div className="form-group">
                <label>Descripción</label>
                <textarea
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  rows={3}
                />
              </div>
              <div className="form-group">
                <label>
                  <input
                    type="checkbox"
                    checked={formData.active}
                    onChange={(e) => setFormData({ ...formData, active: e.target.checked })}
                  />
                  Activa
                </label>
              </div>
              <div className="form-actions">
                <button type="button" onClick={handleCloseModal} className="btn-secondary">
                  Cancelar
                </button>
                <button type="submit" className="btn-primary">
                  Guardar
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

