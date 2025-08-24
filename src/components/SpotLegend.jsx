import React from "react";

const SpotLegend = () => (
  <div className="flex gap-4 items-center mb-4">
    <span className="flex items-center"><span className="w-4 h-4 bg-green-400 rounded-full mr-1"></span>Available</span>
    <span className="flex items-center"><span className="w-4 h-4 bg-red-400 rounded-full mr-1"></span>Full</span>
    <span className="flex items-center"><span className="w-4 h-4 bg-blue-400 rounded-full mr-1"></span>EV Charging</span>
  </div>
);

export default SpotLegend;
