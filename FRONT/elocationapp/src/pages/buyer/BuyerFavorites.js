import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import api from "../../api/axios";
import { FiTrash2, FiMapPin, FiBox } from "react-icons/fi";
import { toast } from "react-toastify";
import "./Browse.css"; // Reuse browse styles for grid

export default function BuyerFavorites() {
  const [favorites, setFavorites] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    fetchFavorites();
  }, []);

  const fetchFavorites = async () => {
    try {
      const res = await api.get("favorites/");
      setFavorites(res.data.results || res.data);
    } catch (err) {
      console.error(err);
      toast.error("Failed to load favorites.");
    } finally {
      setLoading(false);
    }
  };

  const handleRemove = async (id) => {
    try {
      await api.delete(`favorites/${id}/`);
      setFavorites(favorites.filter(f => f.id !== id));
      toast.success("Removed from favorites.");
    } catch (err) {
      console.error(err);
      toast.error("Failed to remove favorite.");
    }
  };

  return (
    <div className="browse-container">
      <h1>My Favorites</h1>
      
      {loading ? (
        <p>Loading favorites...</p>
      ) : favorites.length === 0 ? (
        <p>You haven't added any favorites yet.</p>
      ) : (
        <div className="scraps-grid mt-4">
          {favorites.map(fav => (
            <div key={fav.id} className="scrap-card">
              <div className="scrap-img-placeholder">
                {fav.scrap.image ? <img src={fav.scrap.image} alt={fav.scrap.title} /> : <FiBox size={40} color="#ccc" />}
              </div>
              <div className="scrap-info">
                <h3>{fav.scrap.title}</h3>
                <p className="scrap-cat">{fav.scrap.category}</p>
                <div className="scrap-meta">
                  <span>{fav.scrap.quantity} {fav.scrap.unit}</span>
                  <span className="scrap-price">${fav.scrap.price}/{fav.scrap.unit}</span>
                </div>
                <p className="scrap-loc"><FiMapPin /> {fav.scrap.location_name}</p>
                <div style={{display: 'flex', gap: '0.5rem', marginTop: '1rem'}}>
                  <button 
                    className="btn btn-primary" 
                    style={{flex: 1}}
                    onClick={() => navigate(`/buyer/scraps/${fav.scrap.id}`)}
                  >
                    View Details
                  </button>
                  <button 
                    className="btn btn-secondary" 
                    title="Remove Favorite"
                    onClick={() => handleRemove(fav.id)}
                  >
                    <FiTrash2 />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
