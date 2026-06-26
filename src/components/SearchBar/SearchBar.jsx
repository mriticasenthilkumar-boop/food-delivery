import React, { useState } from "react";
import "./SearchBar.css";

const SearchBar = ({ onSearch }) => {
  const [search, setSearch] = useState("");

  const handleSearch = (e) => {
    const value = e.target.value;
    setSearch(value);

    if (onSearch) {
      onSearch(value);
    }
  };

  return (
    <div className="search-bar">
      <input
        type="text"
        placeholder="Search food, restaurants..."
        value={search}
        onChange={handleSearch}
      />

      <button>🔍</button>
    </div>
  );
};

export default SearchBar;