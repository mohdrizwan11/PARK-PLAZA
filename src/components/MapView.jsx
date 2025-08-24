

import React, { useEffect, useRef, useState } from "react";

const MapView = ({ spots }) => {
  const mapRef = useRef(null);
  const markersRef = useRef([]);
  const [mapLoaded, setMapLoaded] = useState(false);

  useEffect(() => {
    if (!window.google) {
      const script = document.createElement("script");
      script.src = `https://maps.googleapis.com/maps/api/js?key=${process.env.REACT_APP_GOOGLE_MAPS_API_KEY}`;
      script.async = true;
      script.onload = () => {
        setMapLoaded(true);
        initMap();
      };
      document.body.appendChild(script);
    } else {
      setMapLoaded(true);
      initMap();
    }
    // eslint-disable-next-line
  }, [spots]);

  function initMap() {
    if (!mapRef.current) return;
    const defaultCenter = { lat: 22.9734, lng: 78.6569 };
    let center = defaultCenter;
    if (spots.length && spots[0].lat && spots[0].lng) {
      center = { lat: spots[0].lat, lng: spots[0].lng };
    }
    const map = new window.google.maps.Map(mapRef.current, {
      center,
      zoom: spots.length > 0 ? 13 : 5,
      mapId: "DEMO_MAP_ID"
    });
    markersRef.current.forEach(m => m.setMap(null));
    markersRef.current = [];
    spots.forEach(spot => {
      if (spot.lat && spot.lng) {
        const marker = new window.google.maps.Marker({
          position: { lat: spot.lat, lng: spot.lng },
          map,
          title: spot.name,
          icon: {
            url: spot.available ? "https://maps.google.com/mapfiles/ms/icons/green-dot.png" : "https://maps.google.com/mapfiles/ms/icons/red-dot.png",
          },
        });
        const info = new window.google.maps.InfoWindow({
          content: `<div style='font-weight:bold;color:#2563eb;'>${spot.name}</div><div>${spot.address}</div><div>₹${spot.pricePerHour}/hr</div>`
        });
        marker.addListener("click", () => info.open(map, marker));
        markersRef.current.push(marker);
      }
    });
  }

  return (
    <div className="w-full h-80 md:h-96 rounded-xl shadow-lg mb-8 overflow-hidden border-2 border-blue-100 relative">
      <div ref={mapRef} className="w-full h-full" />
      {!mapLoaded && (
        <div className="absolute inset-0 flex items-center justify-center text-gray-400 text-lg bg-white/80 z-10">
          Loading map...
        </div>
      )}
    </div>
  );
};

export default MapView;
