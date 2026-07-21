import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import api from "../../api/axios";
import { FiMapPin, FiBox, FiPhone, FiMail, FiHeart, FiShoppingCart, FiArrowLeft } from "react-icons/fi";
import { toast } from "react-toastify";
import ScrapMap from "../../components/ScrapMap";
import "./ScrapDetails.css";
import { useAuth } from "../../context/AuthContext";

export default function ScrapDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();
  const [scrap, setScrap] = useState(null);
  const [loading, setLoading] = useState(true);
  const [requestQty, setRequestQty] = useState(1);

  useEffect(() => {
    const fetchScrapDetails = async () => {
      try {
        const res = await api.get(`scraps/${id}/`);
        setScrap(res.data);
        setLoading(false);
      } catch (err) {
        console.error(err);
        toast.error("Failed to load scrap details.");
        setLoading(false);
      }
    };
    
    fetchScrapDetails();
  }, [id]);

  const handlePurchaseRequest = async () => {
    try {
      await api.post("requests/", {
        scrap: scrap.id,
        quantity_requested: requestQty,
        message: "I am interested in purchasing this scrap.",
      });
      toast.success("Purchase request sent successfully!");
    } catch (err) {
      toast.error("Failed to send purchase request.");
    }
  };

  const handleAddToFavorites = async () => {
    try {
      await api.post("favorites/", { scrap: scrap.id });
      toast.success("Added to favorites!");
    } catch (err) {
      toast.error("Failed to add to favorites. Maybe already added?");
    }
  };

  if (loading) return <div className="p-4">Loading details...</div>;
  if (!scrap) return <div className="p-4">Scrap not found.</div>;

  return (
    <div className="scrap-details-page">
      <button className="btn btn-secondary mb-4" onClick={() => navigate(-1)}>
        <FiArrowLeft /> Back to Browse
      </button>

      <div className="scrap-details-grid">
        <div className="scrap-image-section">
          {scrap.image ? (
            <img src={scrap.image} alt={scrap.title} className="detail-image" />
          ) : (
            <div className="detail-image-placeholder"><FiBox size={60} /></div>
          )}
        </div>

        <div className="scrap-info-section">
          <h1>{scrap.title}</h1>
          <span className={`status-badge status-${scrap.availability_status}`}>
            {scrap.availability_status}
          </span>
          <p className="price-tag">${scrap.price} <span>/ {scrap.unit}</span></p>
          <p className="description">{scrap.description}</p>
          
          <div className="meta-grid">
            <div className="meta-item">
              <span className="meta-label">Category:</span>
              <span className="meta-value">{scrap.category}</span>
            </div>
            <div className="meta-item">
              <span className="meta-label">Condition:</span>
              <span className="meta-value">{scrap.condition}</span>
            </div>
            <div className="meta-item">
              <span className="meta-label">Available Qty:</span>
              <span className="meta-value">{scrap.quantity} {scrap.unit}</span>
            </div>
            <div className="meta-item">
              <span className="meta-label">Location:</span>
              <span className="meta-value"><FiMapPin /> {scrap.location_name}</span>
            </div>
          </div>

          <div className="seller-card">
            <h3>Seller Information</h3>
            <p><FiMail /> {scrap.seller.email}</p>
            <p><FiPhone /> {scrap.seller.phone_number || "Not provided"}</p>
          </div>

          {user?.role?.toLowerCase() === "buyer" && (
            <div className="buyer-actions">
              <div className="qty-selector">
                <label>Quantity to Request:</label>
                <input 
                  type="number" 
                  value={requestQty} 
                  onChange={(e) => setRequestQty(Number(e.target.value))} 
                  min="1" 
                  max={scrap.quantity} 
                />
              </div>
              <div className="action-buttons">
                <button className="btn btn-primary" onClick={handlePurchaseRequest}>
                  <FiShoppingCart /> Send Request
                </button>
                <button className="btn btn-secondary" onClick={handleAddToFavorites}>
                  <FiHeart /> Favorite
                </button>
              </div>
            </div>
          )}
        </div>
      </div>

      <div className="map-section mt-4">
        <h3>Location Map</h3>
        <ScrapMap scraps={[scrap]} />
      </div>
    </div>
  );
}
