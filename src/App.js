import React, { useState } from "react";
import VehicleTrackerMap from "./components/VehicleTrackerMap";
import VehicleDetails from "./components/VehicleDetails";
import vehicleData from "./data/vehicleData";
import "./App.css";

const App = () => {
  const [selected, setSelected] = useState(null);

  return (
    <div className="h-screen bg-gray-100 flex flex-col">
      <h1 className="text-3xl font-bold text-center p-4 text-blue-700">
        Real-Time Vehicle Tracking Dashboard
      </h1>
      <div className="flex flex-col md:flex-row gap-4 px-4">
        <div className="md:w-2/3">
          <VehicleTrackerMap data={vehicleData} onSelect={setSelected} />
        </div>
        <div className="md:w-1/3">
          <VehicleDetails vehicle={selected} />
        </div>
      </div>
    </div>
  );
};

export default App;
