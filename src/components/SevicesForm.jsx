// src/components/ServiceForm.jsx
import React, { useState, useEffect } from "react";
import Swal from "sweetalert2";
import axios from "axios";
import "./ServiceForm.css";

function SevicesForm({ selectedService, onClose }) {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    service: selectedService || "",
  });
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [loadingUser, setLoadingUser] = useState(true);

  useEffect(() => {
    const fetchUser = async () => {
      const token = localStorage.getItem("token");

      if (token) {
        try {
          const config = {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          };
          const res = await axios.get('http://localhost:5000/api/auth/me', config);
          const userData = res.data;
          
          setFormData((prev) => ({
            ...prev,
            name: userData.name || "",
            email: userData.email || "",
            phone: userData.phone || "",
          }));
          setIsLoggedIn(true);
        } catch (err) {
          console.error('Error fetching user for ServiceForm:', err);
          setIsLoggedIn(false);
          localStorage.removeItem('token');
        }
      }
      setLoadingUser(false);
    };
    fetchUser();
  }, []);

  const handleChange = (e) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const res = await axios.post("http://localhost:5000/api/service-inquiry", formData);

      Swal.fire("Submitted!", res.data.message, "success").then(() => {
        onClose();
      });

    } catch (error) {
      console.error("Error submitting service form:", error);
      const errorMessage = error.response?.data?.error || "Failed to send inquiry.";
      Swal.fire("Error", errorMessage, "error");
    }
  };

  if (loadingUser) {
    return (
      <div className="form-overlay">
        <div className="form-container">
          <p>Loading user details...</p>
        </div>
      </div>
    );
  }

  return (
    <div
      className="form-overlay"
      onClick={(e) => {
        if (e.target.classList.contains("form-overlay")) onClose();
      }}
    >
      <form
        className="form-container"
        onSubmit={handleSubmit}
        onClick={(e) => e.stopPropagation()}
      >
        <button type="button" className="form-close" onClick={onClose}>
          ×
        </button>
        <h3>Get in Touch for<br></br> {selectedService}</h3>
        <input
          type="text"
          name="name"
          placeholder="Your Name"
          required
          value={formData.name}
          onChange={handleChange}
          readOnly={isLoggedIn}
        />
        <input
          type="email"
          name="email"
          placeholder="Your Email"
          required
          value={formData.email}
          onChange={handleChange}
          readOnly={isLoggedIn}
        />
        <input
          type="tel"
          name="phone"
          placeholder="Phone Number"
          required
          value={formData.phone}
          onChange={handleChange}
        />
        <select
          name="service"
          required
          value={formData.service}
          onChange={handleChange}
        >
          <option value="">Select Loan Type</option>
          <option value="Home Loan">Home Loan</option>
          <option value="Personal Loan">Personal Loan</option>
          <option value="Business Loan">Business Loan</option>
          <option value="Others">Others</option>
        </select>
        <button type="submit">Submit</button>
      </form>
    </div>
  );
}

export default SevicesForm;
