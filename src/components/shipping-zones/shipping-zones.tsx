import { useEffect, useState } from 'react';
import { IShippingZone } from '../../types';
import {
  getShippingZones,
  createShippingZone,
  updateShippingZone,
  deleteShippingZone,
} from '../../services/shipping-zones-service';
import './shipping-zones.scss';

export const ShippingZones = () => {
  const [zones, setZones] = useState<IShippingZone[]>([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [editingZone, setEditingZone] = useState<IShippingZone | null>(null);
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    price: '',
    estimated_days: '',
    active: true,
  });

  useEffect(() => {
    loadZones();
  }, []);

  const loadZones = async () => {
    try {
      const data = await getShippingZones();
      setZones(data);
    } catch (error) {
      console.error('Error al cargar zonas de envío:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleOpenModal = (zone?: IShippingZone) => {
    if (zone) {
      setEditingZone(zone);
      setFormData({
        name: zone.name || '',
        description: zone.description || '',
        price: zone.price.toString(),
        estimated_days: zone.estimated_days?.toString() || '',
        active: zone.active === 1,
      });
    } else {
      setEditingZone(null);
      setFormData({
        name: '',
        description: '',
        price: '',
        estimated_days: '',
        active: true,
      });
    }
    setShowModal(true);
  };

  const handleCloseModal = () => {
    setShowModal(false);
    setEditingZone(null);
    setFormData({
      name: '',
      description: '',
      price: '',
      estimated_days: '',
      active: true,
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const zoneData = {
        name: formData.name,
        description: formData.description || undefined,
        price: parseFloat(formData.price),
        estimated_days: formData.estimated_days ? parseInt(formData.estimated_days) : undefined,
        active: formData.active ? 1 : 0,
      };

      if (editingZone) {
        await updateShippingZone(editingZone.id, zoneData);
      } else {
        await createShippingZone(zoneData);
      }
      handleCloseModal();
      loadZones();
    } catch (error) {
      console.error('Error al guardar zona de envío:', error);
    }
  };

  const handleDelete = async (id: number) => {
    if (confirm('¿Estás seguro de eliminar esta zona de envío?')) {
      try {
        await deleteShippingZone(id);
        loadZones();
      } catch (error) {
        console.error('Error al eliminar zona de envío:', error);
      }
    }
  };

  if (loading) {
    return <div className="loading">Cargando...</div>;
  }

  return (
    <div className="shipping-zones">
      <div className="page-header">
        <h2>Zonas de Envío</h2>
        <button onClick={() => handleOpenModal()} className="btn-primary">
          + Nueva Zona de Envío
        </button>
      </div>

      <div className="table-container">
        <table>
          <thead>
            <tr>
              <th>Nombre</th>
              <th>Precio</th>
              <th>Días Estimados</th>
              <th>Estado</th>
              <th>Descripción</th>
              <th>Acciones</th>
            </tr>
          </thead>
          <tbody>
            {zones.length === 0 ? (
              <tr>
                <td colSpan={6} className="empty-state">
                  No hay zonas de envío registradas
                </td>
              </tr>
            ) : (
              zones.map((zone) => (
                <tr key={zone.id}>
                  <td>{zone.name}</td>
                  <td>${zone.price.toFixed(2)}</td>
                  <td>{zone.estimated_days ? `${zone.estimated_days} días` : '-'}</td>
                  <td>
                    <span className={zone.active === 1 ? 'status-active' : 'status-inactive'}>
                      {zone.active === 1 ? 'Activa' : 'Inactiva'}
                    </span>
                  </td>
                  <td>{zone.description || '-'}</td>
                  <td>
                    <button
                      onClick={() => handleOpenModal(zone)}
                      className="btn-edit"
                    >
                      Editar
                    </button>
                    <button
                      onClick={() => handleDelete(zone.id)}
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
            <h3>{editingZone ? 'Editar Zona de Envío' : 'Nueva Zona de Envío'}</h3>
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
                <label>Precio *</label>
                <input
                  type="number"
                  step="0.01"
                  min="0"
                  value={formData.price}
                  onChange={(e) => setFormData({ ...formData, price: e.target.value })}
                  required
                />
              </div>
              <div className="form-group">
                <label>Días Estimados</label>
                <input
                  type="number"
                  min="1"
                  value={formData.estimated_days}
                  onChange={(e) => setFormData({ ...formData, estimated_days: e.target.value })}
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

