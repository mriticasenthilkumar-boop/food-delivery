import React from "react";
import "./Cart.css";

const cartItems = [
  {
    id: 1,
    name: "Pizza",
    price: 299,
    quantity: 2,
    image: "https://via.placeholder.com/100",
  },
  {
    id: 2,
    name: "Burger",
    price: 199,
    quantity: 1,
    image: "https://via.placeholder.com/100",
  },
];

const Cart = () => {
  const total = cartItems.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  return (
    <div className="cart">
      <h2>Your Cart</h2>

      {cartItems.map((item) => (
        <div className="cart-item" key={item.id}>
          <img src={item.image} alt={item.name} />

          <div className="cart-details">
            <h3>{item.name}</h3>
            <p>₹{item.price}</p>
          </div>

          <div className="cart-quantity">
            <button>-</button>
            <span>{item.quantity}</span>
            <button>+</button>
          </div>

          <h3>₹{item.price * item.quantity}</h3>

          <button className="remove-btn">Remove</button>
        </div>
      ))}

      <div className="cart-total">
        <h2>Total : ₹{total}</h2>

        <button className="checkout-btn">
          Proceed to Checkout
        </button>
      </div>
    </div>
  );
};

export default Cart;