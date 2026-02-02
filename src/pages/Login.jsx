import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import Swal from "sweetalert2";
import axios from "axios";
import "./Login.css";

const Login = () => {
  const [formData, setFormData] = useState({ email: "", password: "" });
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const res = await axios.post("http://localhost:5000/api/auth/login", formData);
      const { token, user } = res.data;

      // Save token and user info
      localStorage.setItem("ajiwise-token", token);
      localStorage.setItem("ajiwise-user", JSON.stringify(user));

      Swal.fire("Login Successful", `Welcome, ${user.name}!`, "success").then(() => {
        navigate("/"); // Redirect to homepage
      });
    } catch (err) {
      const errorMessage = err.response?.data?.error || "Server Error";

      if (errorMessage === "User not found. Please register.") {
        Swal.fire("Registration Required", "Please register first.", "info").then(() => {
          navigate("/register");
        });
      } else if (errorMessage === "Invalid password") {
        Swal.fire("Login Failed", "Invalid password. Please check your password.", "error");
      } else {
        Swal.fire("Login Failed", errorMessage, "error");
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="login-wrapper">
      <form className="login-form" onSubmit={handleSubmit}>
        <h2>User Login</h2>

        <input
          type="email"
          name="email"
          placeholder="Enter your email"
          value={formData.email}
          onChange={handleChange}
          required
        />

        <input
          type="password"
          name="password"
          placeholder="Enter password"
          value={formData.password}
          onChange={handleChange}
          required
        />

        <button type="submit" disabled={loading}>
          {loading ? "Logging in..." : "Login"}
        </button>

        <p className="redirect-link">
          Don't have an account? <a href="/register">Register here</a>
        </p>
      </form>
    </div>
  );
};

export default Login;
