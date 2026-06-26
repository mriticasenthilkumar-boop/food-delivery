import React, { useState } from "react";
import "./LoginPopup.css";

const LoginPopup = ({ setShowLogin }) => {
  const [currState, setCurrState] = useState("Login");

  return (
    <div className="login-popup">
      <form className="login-popup-container">

        <div className="login-popup-title">
          <h2>{currState}</h2>

          <span
            className="close-btn"
            onClick={() => setShowLogin(false)}
          >
            ✖
          </span>
        </div>

        <div className="login-popup-inputs">

          {currState === "Sign Up" && (
            <input
              type="text"
              placeholder="Your Name"
              required
            />
          )}

          <input
            type="email"
            placeholder="Your Email"
            required
          />

          <input
            type="password"
            placeholder="Password"
            required
          />

        </div>

        <button type="submit">
          {currState === "Sign Up"
            ? "Create Account"
            : "Login"}
        </button>

        <div className="login-popup-condition">
          <input type="checkbox" required />
          <p>
            By continuing, I agree to the Terms of Use & Privacy Policy.
          </p>
        </div>

        {currState === "Login" ? (
          <p>
            Create a new account?
            <span onClick={() => setCurrState("Sign Up")}>
              Click here
            </span>
          </p>
        ) : (
          <p>
            Already have an account?
            <span onClick={() => setCurrState("Login")}>
              Login here
            </span>
          </p>
        )}

      </form>
    </div>
  );
};

export default LoginPopup;