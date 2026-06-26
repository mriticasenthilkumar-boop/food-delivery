import React from "react";
import "./RestaurantCard.css";

const RestaurantCard = ({ image, name, rating, cuisine, price }) => {
  return (
    <div className="restaurant-card">
      <img src={image} alt={name} />

      <div className="restaurant-info">
        <h3>{name}</h3>

        <p>{cuisine}</p>

        <div className="restaurant-bottom">
          <span>⭐ {rating}</span>
          <span>₹{price}</span>
        </div>

        <button>Add to Cart</button>
      </div>
    </div>
  );
};

export default RestaurantCard;