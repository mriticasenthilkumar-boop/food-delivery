import React from "react";
import "./PlaceOrder.css";

const PlaceOrder = () => {
  return (
    <div className="place-order">

      <div className="place-order-left">
        <h2>Delivery Information</h2>

        <div className="multi-fields">
          <input type="text" placeholder="First Name" />
          <input type="text" placeholder="Last Name" />
        </div>

        <input type="email" placeholder="Email Address" />
        <input type="text" placeholder="Street" />

        <div className="multi-fields">
          <input type="text" placeholder="City" />
          <input type="text" placeholder="State" />
        </div>

        <div className="multi-fields">
          <input type="text" placeholder="Zip Code" />
          <input type="text" placeholder="Country" />
        </div>

        <input type="text" placeholder="Phone Number" />

        <button>Place Order</button>
      </div>

      <div className="place-order-right">
        <h2>Order Summary</h2>

        <div className="summary-box">
          <p>Items Total <span>₹498</span></p>
          <p>Delivery Fee <span>₹40</span></p>
          <hr />
          <h3>Total <span>₹538</span></h3>
        </div>
      </div>

    </div>
  );
};

export default PlaceOrder;