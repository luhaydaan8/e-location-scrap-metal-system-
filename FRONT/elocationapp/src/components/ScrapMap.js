import React from "react";
import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
import "leaflet/dist/leaflet.css";
import L from "leaflet";

delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: require("leaflet/dist/images/marker-icon-2x.png"),
  iconUrl: require("leaflet/dist/images/marker-icon.png"),
  shadowUrl: require("leaflet/dist/images/marker-shadow.png")
});

const TANZANIA_BOUNDS = [[-11.76, 29.32], [-0.98, 40.44]];
const TANZANIA_CENTER = [-6.3690, 34.8888];

export default function ScrapMap({ scraps, onMarkerClick }) {
  // Always center on TZ for a holistic view, or default TZ center if no scraps
  const center = TANZANIA_CENTER; 

  return (
    <div style={{ height: "400px", width: "100%", borderRadius: "0.5rem", overflow: "hidden" }}>
      <MapContainer 
        center={center} 
        zoom={6} 
        minZoom={5}
        maxZoom={18}
        maxBounds={TANZANIA_BOUNDS}
        maxBoundsViscosity={1.0}
        style={{ height: "100%", width: "100%" }}
      >
        <TileLayer
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          attribution="&copy; OpenStreetMap contributors"
        />
        {scraps.map(scrap => (
          <Marker 
            key={scrap.id} 
            position={[scrap.latitude, scrap.longitude]}
            eventHandlers={{ click: () => onMarkerClick && onMarkerClick(scrap) }}
          >
            <Popup>
              <strong>{scrap.title}</strong><br/>
              {scrap.seller && scrap.seller.full_name && (
                <>Seller: {scrap.seller.full_name}<br/></>
              )}
              {scrap.quantity} {scrap.unit} at ${scrap.price}<br/>
              {scrap.location_name}
            </Popup>
          </Marker>
        ))}
      </MapContainer>
    </div>
  );
}
