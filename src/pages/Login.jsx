
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { motion } from "motion/react";
import { useAuth } from "../context/AuthContext";
import "./Auth.css";

function Login() {
  const navigate = useNavigate();
  const { loginUser } = useAuth();

  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const [error, setError] = useState("");

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
    setError("");
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const success = loginUser(formData.email.trim().toLowerCase());

    if (!success) {
      setError("Account not found. Please create an account first.");
      return;
    }

    navigate("/");
  };

  return (
    <main className="auth-page">
      <motion.section
        className="auth-card login-card"
        initial={{ opacity: 0, y: 25 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <div className="auth-heading">
          <span>WELCOME BACK TO ÉLORA</span>
          <h1>Sign In</h1>
          <p>Your world of timeless fragrances awaits.</p>
        </div>

        <form onSubmit={handleSubmit} className="auth-form">
          <label className="auth-field">
            Email Address
            <input
              type="email"
              name="email"
              placeholder="you@example.com"
              value={formData.email}
              onChange={handleChange}
              required
            />
          </label>

          <label className="auth-field">
            Password
            <input
              type="password"
              name="password"
              placeholder="Enter your password"
              value={formData.password}
              onChange={handleChange}
              required
            />
          </label>

          {error && <p className="auth-error">{error}</p>}

          <button type="submit" className="auth-submit">
            SIGN IN
          </button>
        </form>

        <p className="auth-switch">
          New to ÉLORA? <Link to="/register">Create Account</Link>
        </p>

        <Link to="/" className="auth-back-home">
          ← BACK TO HOME
        </Link>
      </motion.section>
    </main>
  );
}

export default Login;
