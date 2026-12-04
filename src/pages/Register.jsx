
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { motion } from "motion/react";
import { useAuth } from "../context/AuthContext";
import "./Auth.css";

function Register() {
  const navigate = useNavigate();
  const { saveRegisteredUser } = useAuth();

  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    password: "",
    confirmPassword: "",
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

    if (formData.password.length < 6) {
      setError("Password must be at least 6 characters.");
      return;
    }

    if (formData.password !== formData.confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

    const existingUser = JSON.parse(
      localStorage.getItem("elora-registered-user") || "null"
    );

    if (
      existingUser &&
      existingUser.email.toLowerCase() === formData.email.toLowerCase()
    ) {
      setError("An account with this email already exists.");
      return;
    }

    saveRegisteredUser({
      firstName: formData.firstName.trim(),
      lastName: formData.lastName.trim(),
      email: formData.email.trim().toLowerCase(),
      phone: formData.phone,
    });

    navigate("/");
  };

  return (
    <main className="auth-page">
      <motion.section
        className="auth-card"
        initial={{ opacity: 0, y: 25 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <div className="auth-heading">
          <span>ÉLORA · PRIVATE MEMBERSHIP</span>
          <h1>Create Account</h1>
          <p>Join us and discover the art of fine fragrance.</p>
        </div>

        <form onSubmit={handleSubmit} className="auth-form">
          <div className="auth-name-grid">
            <label className="auth-field">
              First Name
              <input
                type="text"
                name="firstName"
                placeholder="First name"
                value={formData.firstName}
                onChange={handleChange}
                required
              />
            </label>

            <label className="auth-field">
              Last Name
              <input
                type="text"
                name="lastName"
                placeholder="Last name"
                value={formData.lastName}
                onChange={handleChange}
                required
              />
            </label>
          </div>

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
            Phone Number
            <input
              type="tel"
              name="phone"
              placeholder="10-digit mobile number"
              pattern="[0-9]{10}"
              maxLength={10}
              value={formData.phone}
              onChange={handleChange}
              required
            />
          </label>

          <label className="auth-field">
            Password
            <input
              type="password"
              name="password"
              placeholder="Minimum 6 characters"
              minLength={6}
              value={formData.password}
              onChange={handleChange}
              required
            />
          </label>

          <label className="auth-field">
            Confirm Password
            <input
              type="password"
              name="confirmPassword"
              placeholder="Re-enter password"
              value={formData.confirmPassword}
              onChange={handleChange}
              required
            />
          </label>

          {error && <p className="auth-error">{error}</p>}

          <button type="submit" className="auth-submit">
            CREATE ACCOUNT
          </button>
        </form>

        <p className="auth-switch">
          Already a member? <Link to="/login">Sign In</Link>
        </p>

        <Link to="/" className="auth-back-home">
          ← BACK TO HOME
        </Link>
      </motion.section>
    </main>
  );
}

export default Register;
