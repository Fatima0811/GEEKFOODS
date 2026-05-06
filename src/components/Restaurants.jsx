import React, { useState } from 'react';
import './Restaurants.css';

const Restaurants = () => {
  // Yeh aapka data hai (Isay aap JSON file se bhi la sakti hain)
  const initialData = [
    { id: 1, name: ".CN Chinese", address: "228 City Road, Cardiff", postcode: "CF24 3JH", rating: 5, type: "Chinese" },
    { id: 2, name: "@ Thai", address: "376 Rayleigh Road, Essex", postcode: "SS9 5PT", rating: 5, type: "Thai" },
    { id: 3, name: "@ Thai Restaurant", address: "30 Greyhound Road, London", postcode: "W6 8NX", rating: 4, type: "Thai" },
    { id: 4, name: "042 Restaurant & Bar", address: "885 High Road, London", postcode: "E11 1HR", rating: 3, type: "African" },
    { id: 5, name: "@Indian.com", address: "9 Broughton Hall Road", postcode: "CH4 0QR", rating: 5, type: "Curry" },
    { id: 6, name: "007 Takeaway", address: "6 Drummond Street, Rotherham", postcode: "S65 1HY", rating: 5, type: "Pizza" },
  ];

  const [searchTerm, setSearchTerm] = useState("");
  const [minRating, setMinRating] = useState(0);

  // Filtering Logic
  const filteredRestaurants = initialData.filter((res) => {
    return (
      res.name.toLowerCase().includes(searchTerm.toLowerCase()) &&
      res.rating >= minRating
    );
  });

  return (
    <div className="res-page">
      <div className="filter-bar">
        <input 
          type="text" 
          placeholder="Search restaurants..." 
          onChange={(e) => setSearchTerm(e.target.value)} 
        />
        <div className="rating-filter">
          <span>Minimum Rating: </span>
          <input 
            type="number" 
            min="0" max="5" 
            value={minRating}
            onChange={(e) => setMinRating(e.target.value)} 
          />
        </div>
      </div>

      <div className="res-grid">
        {filteredRestaurants.map((res) => (
          <div key={res.id} className="res-card">
            <div className="res-header">
              <h3>{res.name} {"⭐".repeat(res.rating)}</h3>
              <p><i className="fas fa-map-marker-alt"></i> {res.address}</p>
              <p>{res.postcode}</p>
            </div>
            <div className="res-footer">
              <span className="res-type"><i className="fas fa-utensils"></i> {res.type}</span>
              <a href="#" className="view-menu">Visit Menu</a>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Restaurants;