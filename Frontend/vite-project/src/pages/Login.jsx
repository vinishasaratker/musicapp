
import React from "react";
import { Link, useNavigate } from "react-router-dom";
import { Music2 } from "lucide-react";
import "./Login.css";

function Login() {

  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();

    // Backend login API baad mein connect karenge
    alert("Login functionality will be connected soon!");
  };

  return (
    <div className="login-container">

      <div className="login-box">

        <Music2 size={45} color="#1ed760" />

        <h1>Welcome Back!</h1>
        <p>Login to continue listening to your music.</p>

        <form onSubmit={handleLogin}>

          <input
            type="email"
            placeholder="Enter your email"
            required
          />

          <input
            type="password"
            placeholder="Enter your password"
            required
          />

          <button type="submit">
            Login
          </button>

        </form>

        <p className="signup-text">
          Don't have an account?
          <Link to="/signup"> Sign Up</Link>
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

export default Login;
