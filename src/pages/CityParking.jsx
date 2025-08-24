import React from "react";
import { useParams } from "react-router-dom";
import spotsData from "../data/parkingSpots.json";
import MapView from "../components/MapView";
import ParkingList from "../components/ParkingList";
import SpotLegend from "../components/SpotLegend";

const CityParking = () => {
  const { cityName } = useParams();
  const citySpots = spotsData.filter(
    (spot) => spot.city.toLowerCase() === cityName.toLowerCase()
  );

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-4 text-blue-700">Parking in {cityName}</h1>
      <SpotLegend />
      <MapView spots={citySpots} />
      <ParkingList spots={citySpots} />
    </div>
  );
};

export default CityParking;
