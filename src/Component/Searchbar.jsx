import React from "react";
import './searchbar.css'

export default function Searchbar({ news, setnews, getdata }) {
  return (
    <div className="searchbars" >
      <input
        placeholder="Countryname..."
        type="text"
        value={news}
        onChange={(e) => setnews(e.target.value)}
      />

      <button onClick={() => getdata( news)}> Click</button>
    </div>
  );
}
