import React from "react";
import "./Footer.css";

const Footer = () => {
  return (
    <div className="footer">
      <div className="footer-content">
        <h2>Zomato Clone</h2>
        <p>
          Delicious food delivered to your doorstep.
        </p>

        <ul className="footer-links">
          <li>Home</li>
          <li>Menu</li>
          <li>About</li>
          <li>Contact</li>
        </ul>
      </div>

      <hr />

      <p className="footer-copy">
        © 2026 Zomato Clone. All Rights Reserved.
      </p>
    </div>
  );
};

export default Footer;