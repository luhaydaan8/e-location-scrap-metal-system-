import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import api from "../../api/axios";
import ScrapMap from "../../components/ScrapMap";
import "./Browse.css";
import { FiSearch, FiFilter, FiMapPin, FiBox } from "react-icons/fi";

export default function BrowseScraps() {
  const [scraps, setScraps] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const navigate = useNavigate();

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

  const filteredScraps = scraps.filter(s => s.title.toLowerCase().includes(search.toLowerCase()));

  const handleViewDetails = (scrap) => {
    navigate(`/buyer/scraps/${scrap.id}`);
  };

  return (
    <div className="browse-container">
      <div className="browse-header">
        <h1>Browse Scraps</h1>
        <div className="search-bar">
          <FiSearch className="search-icon" />
          <input type="text" placeholder="Search scrap metal..." value={search} onChange={e => setSearch(e.target.value)} />
          <button className="btn btn-secondary"><FiFilter /> Filters</button>
        </div>
      </div>
      
      <div className="map-section">
        <ScrapMap scraps={filteredScraps} onMarkerClick={handleViewDetails} />
      </div>

      <div className="scraps-grid">
        {loading ? <p>Loading scraps...</p> : filteredScraps.map(scrap => (
          <div key={scrap.id} className="scrap-card">
            <div className="scrap-img-placeholder">
              {scrap.image ? <img src={scrap.image} alt={scrap.title} /> : <FiBox size={40} color="#ccc" />}
            </div>
            <div className="scrap-info">
              <h3>{scrap.title}</h3>
              <p className="scrap-cat">{scrap.category}</p>
              <div className="scrap-meta">
                <span>{scrap.quantity} {scrap.unit}</span>
                <span className="scrap-price">${scrap.price}/{scrap.unit}</span>
              </div>
              <p className="scrap-loc"><FiMapPin /> {scrap.location_name}</p>
              <button 
                className="btn btn-primary w-100 mt-2" 
                onClick={() => handleViewDetails(scrap)}
              >
                View Details
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
