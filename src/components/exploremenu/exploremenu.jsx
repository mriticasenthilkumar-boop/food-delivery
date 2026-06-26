import React from "react";
import "./ExploreMenu.css";

const categories = [
  "Pizza",
  "Burger",
  "Biryani",
  "Pasta",
  "Cake",
  "Ice Cream",
  "Sandwich",
  "South Indian"
];

const ExploreMenu = () => {
  return (
    <div className="explore-menu">
      <h2>Explore Our Menu</h2>
      <p>Choose your favourite food category.</p>

      <div className="menu-list">
        {categories.map((item, index) => (
          <div key={index} className="menu-item">
            {item}
          </div>
        ))}
      </div>
    </div>
  );
};

export default ExploreMenu;