import { useState } from 'react';
import './App.css';

function App() {
  const [trackingData, setTrackingData] = useState({
    id: 'TRK123456789',
    status: 'In Transit',
    date: '2023-11-20',
  });

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [formData, setFormData] = useState({ id: '', status: '', date: '' });
  const [errors, setErrors] = useState({});

  const handleOpenModal = () => {
    setFormData(trackingData);
    setErrors({});
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    setErrors((prev) => ({ ...prev, [name]: '' })); 
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    // Validation
    const newErrors = {};
    if (!formData.id.trim()) newErrors.id = 'Tracking ID is required';
    if (!formData.status.trim()) newErrors.status = 'Status is required';
    if (!formData.date.trim()) newErrors.date = 'Date is required';

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    setTrackingData(formData);
    handleCloseModal();
  };

  return (
    <div className="app-container">
      <div className="card">
        <div className="card-header">
          <div className="icon-wrapper">
            <svg xmlns="http://www.w3.org/2000/svg" width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <rect x="1" y="3" width="15" height="13" rx="2" ry="2"/>
              <polygon points="16 8 20 8 23 11 23 16 16 16 16 8" />
              <circle cx="5.5" cy="18.5" r="2.5" />
              <circle cx="18.5" cy="18.5" r="2.5" />
            </svg>
          </div>
          <h2>Delivery Tracking</h2>
        </div>
        <div className="card-body">
          <div className="detail-row">
            <span className="label">Tracking ID</span>
            <span className="value font-mono">{trackingData.id}</span>
          </div>
          <div className="detail-row">
            <span className="label">Status</span>
            <span className={`status-badge ${trackingData.status.toLowerCase().replace(/\s+/g, '-')}`}>
              {trackingData.status}
            </span>
          </div>
          <div className="detail-row">
            <span className="label">Expected Delivery</span>
            <span className="value">{trackingData.date}</span>
          </div>
        </div>
        <div className="card-footer">
          <button className="btn-primary" onClick={handleOpenModal}>Update Tracking Info</button>
        </div>
      </div>

      {isModalOpen && (
        <div className="modal-overlay">
          <div className="modal">
            <div className="modal-header">
              <h3>Update Shipment Details</h3>
              <button className="btn-close" onClick={handleCloseModal}>&times;</button>
            </div>
            <form onSubmit={handleSubmit}>
              <div className="form-group">
                <label htmlFor="id">Tracking ID</label>
                <input
                  type="text"
                  id="id"
                  name="id"
                  value={formData.id}
                  onChange={handleInputChange}
                  className={errors.id ? 'error-input' : ''}
                  placeholder="e.g. TRK123456789"
                />
                {errors.id && <span className="error-text">{errors.id}</span>}
              </div>
              <div className="form-group">
                <label htmlFor="status">Delivery Status</label>
                <select
                  id="status"
                  name="status"
                  value={formData.status}
                  onChange={handleInputChange}
                  className={errors.status ? 'error-input' : ''}
                >
                  <option value="">Select Status</option>
                  <option value="Processing">Processing</option>
                  <option value="Dispatched">Dispatched</option>
                  <option value="In Transit">In Transit</option>
                  <option value="Out for Delivery">Out for Delivery</option>
                  <option value="Delivered">Delivered</option>
                </select>
                {errors.status && <span className="error-text">{errors.status}</span>}
              </div>
              <div className="form-group">
                <label htmlFor="date">Expected Delivery Date</label>
                <input
                  type="date"
                  id="date"
                  name="date"
                  value={formData.date}
                  onChange={handleInputChange}
                  className={errors.date ? 'error-input' : ''}
                />
                {errors.date && <span className="error-text">{errors.date}</span>}
              </div>
              <div className="modal-actions">
                <button type="button" className="btn-secondary" onClick={handleCloseModal}>Cancel</button>
                <button type="submit" className="btn-primary">Save Changes</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;
