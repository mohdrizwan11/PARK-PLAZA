import React from "react";
import { Link } from "react-router-dom";

const Navbar = () => (
  <nav className="bg-white shadow-md py-4 px-8 flex justify-between items-center">
    <div className="flex items-center">
  <img src={require("../assets/images/logo1.jpg")} alt="Park Plaza Logo" className="h-10 mr-3 rounded" />
      <span className="font-bold text-xl text-blue-700">Park Plaza</span>
    </div>
    <div>
      <Link to="/" className="mx-3 text-gray-700 hover:text-blue-700">Home</Link>
      <Link to="/about" className="mx-3 text-gray-700 hover:text-blue-700">About</Link>
      <Link to="/contact" className="mx-3 text-gray-700 hover:text-blue-700">Contact</Link>
    </div>
  </nav>
);

export default Navbar;
