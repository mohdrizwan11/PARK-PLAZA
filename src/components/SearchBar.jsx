import React, { useState } from "react";

const SearchBar = ({ onSearch }) => {
  const [query, setQuery] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    onSearch(query);
  };

  return (
    <form onSubmit={handleSubmit} className="flex items-center justify-center mb-6">
      <input
        type="text"
        placeholder="Search by city, area, or name..."
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        className="border border-gray-300 rounded-l px-4 py-2 w-64 focus:outline-none"
      />
      <button
        type="submit"
        className="bg-blue-700 text-white px-4 py-2 rounded-r hover:bg-blue-800"
      >
        Search
      </button>
    </form>
  );
};

export default SearchBar;
