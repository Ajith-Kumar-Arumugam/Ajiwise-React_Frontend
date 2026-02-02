import React, { useState } from "react";
import "./LoanServices.css";
import ServiceForm from "../components/SevicesForm"; // ✅ Make sure spelling matches filename

import loan1 from "../assets/loan1.jpg";
import loan2 from "../assets/loan2.jpg";
import loan3 from "../assets/loan3.jpg";

const services = [
  {
    title: "Home Loan",
    image: loan1,
    amount: "₹50,000 – ₹50,00,000",
    duration: "6 Months – 20 Years",
    perks: "Less Paperwork, Fast Approval",
  },
  {
    title: "Personal Loan",
    image: loan2,
    amount: "₹30,000 – ₹10,00,000",
    duration: "6 Months – 5 Years",
    perks: "Quick Approval, Minimal Docs",
  },
  {
    title: "Business Loan",
    image: loan3,
    amount: "₹1,00,000 – ₹1 Cr",
    duration: "1 – 15 Years",
    perks: "Flexible Terms, Trusted Process",
  },
];

function LoanServices() {
  const [showForm, setShowForm] = useState(false);
  const [selectedService, setSelectedService] = useState("");

  const openForm = (serviceTitle) => {
    setSelectedService(serviceTitle);
    setShowForm(true);
  };

  const closeForm = () => {
    setShowForm(false);
    setSelectedService("");
  };

  return (
    <section className="loan-services-container" id="ourservices">
      <h2>Our Loan Services</h2>
      <div className="loan-cards">
        {services.map((service, index) => (
          <div className="loan-card" key={index}>
            <img src={service.image} alt={service.title} />
            <h3>{service.title}</h3>
            <p><strong>Loan Amount:</strong> {service.amount}</p>
            <p><strong>Duration:</strong> {service.duration}</p>
            <p><strong>Perks:</strong> {service.perks}</p>
            <button className="btn-loan" onClick={() => openForm(service.title)}>
              Contact Now
            </button>
          </div>
        ))}
      </div>

      <button
        className="know-more-main"
        onClick={() => {
          setSelectedService("General Inquiry");
          setShowForm(true);
        }}
      >
        Know More
      </button>

      {/* ✅ Overlay Form Appears Here */}
      {showForm && (
        <ServiceForm
          selectedService={selectedService}
          onClose={closeForm}
        />
      )}
    </section>
  );
}

export default LoanServices;
