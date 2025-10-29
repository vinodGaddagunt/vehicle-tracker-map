import React, { useEffect, useRef, useState } from "react";
import { MapContainer, TileLayer, Marker, Polyline, Popup} from "react-leaflet";
import L from "leaflet";
import "leaflet/dist/leaflet.css";



const VehicleTrackerMap = ({ data, onSelect }) => {
  const [positions, setPositions] = useState(data);
  const [playing, setPlaying] = useState(false);
  const [index, setIndex] = useState(0);
  const mapRef = useRef();

  const vehicleIcon = new L.Icon({
    iconUrl: "https://cdn-icons-png.flaticon.com/512/3448/3448615.png",
    iconSize: [32, 32],
  });

  useEffect(() => {
    let timer;
    if (playing) {
      timer = setInterval(() => {
        setPositions((prev) =>
          prev.map((v) => ({
            ...v,
            lat: v.lat + (Math.random() - 0.5) * 0.01,
            lng: v.lng + (Math.random() - 0.5) * 0.01,
          }))
        );
        setIndex((i) => (i + 1) % 50);
      }, 1000);
    }
    return () => clearInterval(timer);
  }, [playing]);

  return (
    <div className="w-full h-full">
      <div className="flex justify-center mb-3">
        <button
          className="bg-blue-600 text-white px-4 py-2 rounded-lg mx-2 hover:bg-blue-700"
          onClick={() => setPlaying(!playing)}
        >
          {playing ? "Pause" : "Play"}
        </button>
        <span className="text-gray-700 font-medium">
          Time Step: {index}
        </span>
      </div>

      <MapContainer
        center={[17.385, 78.4867]}
        zoom={12}
        scrollWheelZoom
        style={{ height: "70vh", width: "100%" }}
        ref={mapRef}
      >
        <TileLayer
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          attribution="&copy; OpenStreetMap contributors"
        />
        {positions.map((v) => (
          <Marker
            key={v.id}
            position={[v.lat, v.lng]}
            icon={vehicleIcon}
            eventHandlers={{
              click: () => onSelect(v),
            }}
          >
            <Popup>
              <strong>{v.name}</strong>  
              <br />Speed: {v.speed} km/h  
              <br />Status: {v.status}
            </Popup>
          </Marker>
        ))}
        <Polyline positions={positions.map((v) => [v.lat, v.lng])} color="blue" />
      </MapContainer>
    </div>
  );
};

export default VehicleTrackerMap;
