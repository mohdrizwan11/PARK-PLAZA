import React from "react";
import ParkingCard from "./ParkingCard";

const ParkingList = ({ spots }) => (
  <div>
    {spots.length === 0 ? (
      <div className="text-center text-gray-500">No parking spots found.</div>
    ) : (
      spots.map((spot) => <ParkingCard key={spot.id} spot={spot} />)
    )}
  </div>
);

export default ParkingList;
