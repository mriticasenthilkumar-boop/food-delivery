import React from "react";
import "./FoodItem.css";
import { useContext } from "react";
import { StoreContext } from "../../context/StoreContext";

const FoodItem = ({ id,name, price, image }) => {
    const { addToCart } = useContext(StoreContext);
  return (
    <div className="food-item">
      <img src={image} alt={name} className="food-item-image" />

      <div className="food-item-info">
        <h3>{name}</h3>
        <p>₹{price}</p>

        <button onClick={() => addToCart(id)}>
  Add to Cart
</button>
      </div>
    </div>
  );
};

export default FoodItem;