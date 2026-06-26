import React from "react";
import "./FoodDisplay.css";
import FoodItem from "../FoodItem/FoodItem";
import { food_list } from "../../assets/assets";

const FoodDisplay = () => {
  return (
    <div className="food-display">
      <h2>Popular Dishes</h2>

      <div className="food-list">
        {food_list.map((item) => (
          <FoodItem
            key={item.id}
            id={item.id}
            name={item.name}
            price={item.price}
            image={item.image}
          />
        ))}
      </div>
    </div>
  );
};

export default FoodDisplay;