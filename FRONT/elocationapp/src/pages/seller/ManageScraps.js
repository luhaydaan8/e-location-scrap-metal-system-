import React, { useState, useEffect } from "react";
import api from "../../api/axios";
import { FiPlus, FiEdit, FiTrash2, FiMapPin, FiBox } from "react-icons/fi";
import "./ManageScraps.css";
import ScrapMap from "../../components/ScrapMap";
import ScrapFormModal from "./ScrapFormModal";

export default function ManageScraps() {
  const [scraps, setScraps] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingScrap, setEditingScrap] = useState(null);

  useEffect(() => {
    fetchScraps();
  }, []);

  const fetchScraps = async () => {
    try {
      const res = await api.get("scraps/");
      setScraps(res.data.results || res.data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this scrap listing?")) return;
    try {
      await api.delete(`scraps/${id}/`);
      setScraps(scraps.filter(s => s.id !== id));
    } catch (err) {
      console.error(err);
    }
  };

  const handleEdit = (scrap) => {
    setEditingScrap(scrap);
    setIsModalOpen(true);
  };

  const handleAdd = () => {
    setEditingScrap(null);
    setIsModalOpen(true);
  };

  return (
    <div className="manage-scraps">
      <div className="manage-header">
        <h1>Manage My Scraps</h1>
        <button className="btn btn-primary" onClick={handleAdd}><FiPlus /> Add New Scrap</button>
      </div>

      <div className="map-section">
        <ScrapMap scraps={scraps} onMarkerClick={handleEdit} />
      </div>

      <div className="table-responsive">
        <table className="scraps-table">
          <thead>
            <tr>
              <th>Item</th>
              <th>Category</th>
              <th>Qty/Unit</th>
              <th>Price</th>
              <th>Status</th>
              <th>Location</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {loading ? (
              <tr><td colSpan="7" className="text-center">Loading...</td></tr>
            ) : scraps.length === 0 ? (
              <tr><td colSpan="7" className="text-center">No scraps found. Add one!</td></tr>
            ) : (
              scraps.map(scrap => (
                <tr key={scrap.id}>
                  <td>
                    <div className="scrap-cell">
                      {scrap.image ? <img src={scrap.image} alt="scrap" className="mini-img" /> : <div className="mini-img-placeholder"><FiBox/></div>}
                      <span>{scrap.title}</span>
                    </div>
                  </td>
                  <td>{scrap.category}</td>
                  <td>{scrap.quantity} {scrap.unit}</td>
                  <td>${scrap.price}</td>
                  <td>
                    <span className={`status-badge status-${scrap.availability_status}`}>
                      {scrap.availability_status}
                    </span>
                  </td>
                  <td><FiMapPin /> {scrap.location_name.split(',')[0]}</td>
                  <td>
                    <div className="action-btns">
                      <button className="btn-icon edit" onClick={() => handleEdit(scrap)}><FiEdit /></button>
                      <button className="btn-icon delete" onClick={() => handleDelete(scrap.id)}><FiTrash2 /></button>
                    </div>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      <ScrapFormModal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)} 
        scrap={editingScrap} 
        onSuccess={fetchScraps} 
      />
    </div>
  );
}
