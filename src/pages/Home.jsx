

import React, { useState, useMemo } from "react";
import MapView from "../components/MapView";
import ParkingList from "../components/ParkingList";
import SpotLegend from "../components/SpotLegend";
import spotsData from "../data/parkingSpots.json";

const testimonials = [
  {
    name: "Vijay",
    text: "Parkspot is absolutely a genuine company. Preety coordinated well and made work easy. Will definitely recommend Parkspot to others and trustful.",
    image: require("../assets/images/logo1.jpg"),
    rating: 5,
  },
  {
    name: "Manish Tadhiyal",
    text: "Nice customer service, they help you with every step till you get your parking space. Good App, nice support team.",
    image: require("../assets/images/car1.jpg"),
    rating: 5,
  },
  {
    name: "Mohamed Awaiz",
    text: "Definitely a game changer in Bangalore now. You can easily rent a parking spot near you.",
    image: require("../assets/images/car2.jpg"),
    rating: 5,
  },
];

const Home = () => {
  const [query, setQuery] = useState("");



  // Search only on submit
  const [inputValue, setInputValue] = useState("");
  const [searchValue, setSearchValue] = useState("");
  const mapSectionRef = React.useRef(null);

  const handleInputChange = (e) => {
    setInputValue(e.target.value);
  };

  const handleSearch = (e) => {
    e.preventDefault();
    setSearchValue(inputValue);
    if (mapSectionRef.current) {
      mapSectionRef.current.scrollIntoView({ behavior: "smooth" });
    }
  };

  // Real-time search using useMemo for performance
  const filteredSpots = useMemo(() => {
    const lower = searchValue.toLowerCase();
    return spotsData.filter(
      (spot) =>
        spot.name.toLowerCase().includes(lower) ||
        spot.city.toLowerCase().includes(lower) ||
        spot.address.toLowerCase().includes(lower)
    );
  }, [searchValue]);

  return (
    <div className="w-full bg-gradient-to-b from-blue-50 to-white min-h-screen">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-blue-800 to-blue-500 text-white py-20 px-4 text-center shadow-lg">
        <h1 className="text-5xl md:text-6xl font-extrabold mb-4 drop-shadow-lg leading-tight">Parking Just Got a Lot Simpler</h1>
        <p className="text-xl md:text-2xl mb-8 font-medium">Find, compare, and reserve parking in seconds. Save money, time, and stress.</p>
        <form onSubmit={handleSearch} className="max-w-xl mx-auto flex items-center bg-white rounded-lg shadow-md overflow-hidden">
          <input
            type="text"
            value={inputValue}
            onChange={handleInputChange}
            placeholder="Search by city, area, or name..."
            className="flex-1 px-4 py-3 text-lg text-gray-700 focus:outline-none"
            aria-label="Search parking spots"
          />
          <button type="submit" className="px-4 text-blue-700 font-bold text-lg focus:outline-none">🔍</button>
        </form>
      </section>

      {/* Benefits Section */}
      <section className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-8 py-12 px-4 text-center">
        <div>
          <div className="mx-auto mb-2 w-14 h-14 bg-green-100 text-green-700 flex items-center justify-center rounded-full text-3xl">💸</div>
          <h3 className="font-bold text-lg mt-2">Save Money</h3>
          <p className="text-gray-600 text-sm">Up to 50% off, no surprise pricing</p>
        </div>
        <div>
          <div className="mx-auto mb-2 w-14 h-14 bg-blue-100 text-blue-700 flex items-center justify-center rounded-full text-3xl">⏱️</div>
          <h3 className="font-bold text-lg mt-2">Save Time</h3>
          <p className="text-gray-600 text-sm">Compare, book, and go</p>
        </div>
        <div>
          <div className="mx-auto mb-2 w-14 h-14 bg-yellow-100 text-yellow-700 flex items-center justify-center rounded-full text-3xl">😌</div>
          <h3 className="font-bold text-lg mt-2">Save Stress</h3>
          <p className="text-gray-600 text-sm">Guaranteed spot, easy cancellation</p>
        </div>
        <div>
          <div className="mx-auto mb-2 w-14 h-14 bg-red-100 text-red-700 flex items-center justify-center rounded-full text-3xl">🛡️</div>
          <h3 className="font-bold text-lg mt-2">Safety & Security</h3>
          <p className="text-gray-600 text-sm">CCTV, security guard, etc.</p>
        </div>
      </section>

      {/* How It Works Section */}
      <section className="bg-white py-14 px-4">
        <h2 className="text-3xl font-bold text-center mb-10 text-blue-700">How It Works</h2>
        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-10">
          <div className="text-center">
            <div className="mx-auto mb-4 w-20 h-20 bg-blue-100 text-blue-700 flex items-center justify-center rounded-full text-4xl">🔍</div>
            <h3 className="font-bold text-xl mb-2">Discover Amazing Spaces</h3>
            <p className="text-gray-600">Search and compare parking spots in your city or area.</p>
          </div>
          <div className="text-center">
            <div className="mx-auto mb-4 w-20 h-20 bg-green-100 text-green-700 flex items-center justify-center rounded-full text-4xl">💳</div>
            <h3 className="font-bold text-xl mb-2">Reserve, Prepay & Save</h3>
            <p className="text-gray-600">Book a space in a few clicks and save up to 50%.</p>
          </div>
          <div className="text-center">
            <div className="mx-auto mb-4 w-20 h-20 bg-yellow-100 text-yellow-700 flex items-center justify-center rounded-full text-4xl">🚗</div>
            <h3 className="font-bold text-xl mb-2">Drive, Arrive & Park</h3>
            <p className="text-gray-600">Show your pass, park instantly, and go do your thing.</p>
          </div>
        </div>
      </section>

      {/* Featured Parking Spots Section */}
  <section ref={mapSectionRef} className="max-w-6xl mx-auto py-14 px-4">
        <h2 className="text-3xl font-bold text-blue-700 mb-8 text-center">Featured Parking Spots</h2>
        <SpotLegend />
        <MapView spots={filteredSpots} />
        <ParkingList spots={filteredSpots.slice(0, 6)} />
      </section>

      {/* Testimonials Section */}
      <section className="bg-blue-50 py-14 px-4">
        <h2 className="text-3xl font-bold text-blue-700 mb-10 text-center">What Our Customers Say</h2>
        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-10">
          {testimonials.map((t, i) => (
            <div key={i} className="bg-white rounded-xl shadow-lg p-8 flex flex-col items-center hover:shadow-2xl transition">
              <img src={t.image} alt={t.name} className="w-20 h-20 rounded-full mb-4 object-cover border-4 border-blue-100" />
              <div className="flex mb-2">
                {Array.from({ length: t.rating }).map((_, idx) => (
                  <span key={idx} className="text-yellow-400 text-2xl">★</span>
                ))}
              </div>
              <p className="text-gray-700 italic mb-2 text-lg">"{t.text}"</p>
              <div className="font-bold text-blue-700 text-lg">{t.name}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Call to Action Section */}
      <section className="py-14 px-4 text-center">
        <h2 className="text-3xl font-bold mb-4 text-blue-700">Ready to Park Smarter?</h2>
        <p className="text-lg text-gray-600 mb-8">Get your parking spot now or list your own spot for others to book!</p>
        <div className="flex flex-col md:flex-row gap-6 justify-center">
          <a href="#" className="bg-blue-700 text-white px-10 py-4 rounded-xl font-bold text-xl shadow hover:bg-blue-800 transition">Get Your Parking Spot</a>
          <a href="#" className="bg-green-600 text-white px-10 py-4 rounded-xl font-bold text-xl shadow hover:bg-green-700 transition">List Your Spot</a>
        </div>
      </section>
    </div>
  );
};

export default Home;
