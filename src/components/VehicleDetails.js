import React from "react";

const VehicleDetails = ({ vehicle }) => {
  if (!vehicle)
    return (
      <div className="text-gray-500 text-center p-4">
        Select a vehicle marker to view details
      </div>
    );

  return (
    <div className="bg-white p-4 rounded-2xl shadow-md">
      <h2 className="text-lg font-semibold text-gray-800 mb-2">{vehicle.name}</h2>
      <p><strong>Speed:</strong> {vehicle.speed} km/h</p>
      <p><strong>Status:</strong> {vehicle.status}</p>
      <p><strong>Location:</strong> {vehicle.lat.toFixed(3)}, {vehicle.lng.toFixed(3)}</p>
    </div>
  );
};

export default VehicleDetails;
