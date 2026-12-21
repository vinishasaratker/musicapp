
import React from "react";
import { Link, useNavigate } from "react-router-dom";
import { Music2 } from "lucide-react";
import "./Signup.css";

function Signup() {

  const navigate = useNavigate();

  const handleSignup = (e) => {
    e.preventDefault();

    // Backend API next step mein connect karenge
    alert("Signup functionality will be connected soon!");
  };

  return (
    <div className="signup-container">

      <div className="signup-box">

        <Music2 size={45} color="#1ed760" />

        <h1>Create Account</h1>
        <p>Join TuneWave and enjoy your favourite music.</p>

        <form onSubmit={handleSignup}>

          <input
            type="text"
            placeholder="Enter your full name"
            required
          />

          <input
            type="email"
            placeholder="Enter your email"
            required
          />

          <input
            type="password"
            placeholder="Create password"
            minLength="6"
            required
          />

          <button type="submit">
            Sign Up
          </button>

        </form>

        <p className="login-text">
          Already have an account?
          <Link to="/login"> Login</Link>
        </p>

        <button
          className="back-home"
          onClick={() => navigate("/")}
        >
          Back to Home
        </button>

      </div>

    </div>
  );
}

export default Signup;
