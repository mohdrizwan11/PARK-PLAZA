import React from "react";

const ParkingCard = ({ spot }) => (
  <div className="bg-white rounded-lg shadow-md p-4 mb-4 flex flex-col md:flex-row items-center">
    <img
  src={require(`../assets/images/${spot.image || 'car.jpg'}`)}
      alt={spot.name}
      className="w-32 h-24 object-cover rounded mr-4 mb-2 md:mb-0"
    />
    <div className="flex-1">
      <h3 className="text-lg font-bold text-blue-700">{spot.name}</h3>
      <div className="text-gray-600 text-sm">{spot.address}</div>
      <div className="flex flex-wrap gap-2 mt-2">
        <span className="bg-blue-100 text-blue-700 px-2 py-1 rounded text-xs">₹{spot.pricePerHour}/hr</span>
        <span className="bg-gray-100 text-gray-700 px-2 py-1 rounded text-xs">{spot.type}</span>
        <span className="bg-green-100 text-green-700 px-2 py-1 rounded text-xs">{spot.available ? 'Available' : 'Full'}</span>
        <span className="bg-yellow-100 text-yellow-700 px-2 py-1 rounded text-xs">⭐ {spot.rating}</span>
      </div>
      <div className="mt-2 text-xs text-gray-500">{spot.features.join(', ')}</div>
    </div>
  </div>
);

export default ParkingCard;
