import React, { useState } from 'react';
import './Services.css';
import ServiceForm from '../components/SevicesForm';
import Futuerpoints from '../components/FuturePoints';
import loan1 from '../assets/loan1.jpg';
import loan2 from '../assets/loan2.jpg';
import loan3 from '../assets/loan3.jpg';
import lifeImg from '../assets/life.jpg';
import vehicleImg from '../assets/vehicle.jpg';
import medicalImg from '../assets/medical.jpg';

const Services = () => {
  const [showForm, setShowForm] = useState(false);
  const [selectedService, setSelectedService] = useState('');

  const openForm = (service) => {
    setSelectedService(service);
    setShowForm(true);
  };

  const loanServices = [
    {
      title: "Home Loan",
      image: loan1,
      amount: "₹50,000 – ₹50,00,000",
      duration: "6 Months – 20 Years",
      perks: "Less Paperwork, Fast Approval"
    },
    {
      title: "Personal Loan",
      image: loan2,
      amount: "₹30,000 – ₹10,00,000",
      duration: "6 Months – 5 Years",
      perks: "Quick Approval, Minimal Docs"
    },
    {
      title: "Business Loan",
      image: loan3,
      amount: "₹1,00,000 – ₹1 Cr",
      duration: "1 – 15 Years",
      perks: "Flexible Terms, Trusted Process"
    },
  ];

  const insuranceServices = [
    {
      title: "Life Insurance",
      image: lifeImg,
      conditions: [
        "Coverage up to ₹1 Crore",
        "Minimum entry age: 18 years",
        "Tax benefit under 80C"
      ],
    },
    {
      title: "Vehicle Insurance",
      image: vehicleImg,
      conditions: [
        "Covers cars, bikes, scooters",
        "Instant claim support",
        "Cashless repairs at 3000+ garages"
      ],
    },
    {
      title: "Medical Insurance",
      image: medicalImg,
      conditions: [
        "Covers hospitalization & surgery",
        "Pre/post-hospitalization benefits",
        "Cashless treatment in 5000+ hospitals"
      ],
    },
  ];

  return (
    <section className="services-section" id="services">
      <h2 className="services-title">Our Loan Services</h2>
      <div className="services-container">
        {loanServices.map((service, index) => (
          <div className="service-card" key={index}>
            <img src={service.image} alt={service.title} />
            <h3>{service.title}</h3>
            <p><strong>Amount:</strong> {service.amount}</p>
            <p><strong>Duration:</strong> {service.duration}</p>
            <p><strong>Perks:</strong> {service.perks}</p>
            <button className="card-btn" onClick={() => openForm(service.title)}>Contact Now</button>
          </div>
        ))}
      </div>

      <h2 className="services-title">Our Insurance Services</h2>
      <div className="services-container">
        {insuranceServices.map((service, index) => (
          <div className="service-card" key={index}>
            <img src={service.image} alt={service.title} />
            <h3>{service.title}</h3>
            <ul className="conditions-list">
              {service.conditions.map((item, idx) => (
                <li key={idx}>• {item}</li>
              ))}
            </ul>
            <button className="card-btn" onClick={() => openForm(service.title)}>Contact Now</button>
          </div>
        ))}
      </div>

      {/* <div className="benefits-section">
        <h2 className="benefits-heading">Why Choose Ajiwise?</h2>
        <ul className="benefits-list">
          <li>💼 Easy loan process with minimal paperwork</li>
          <li>🏥 Trusted insurance plans with wide coverage</li>
          <li>🕐 Fast approval and 24/7 customer support</li>
          <li>📊 Future: AI-based credit analysis system</li>
          <li>🌐 Expanding to 50+ cities across India soon</li>
        </ul>
      </div> */}

      <Futuerpoints/>
      {showForm && (
        <ServiceForm
          selectedService={selectedService}
          onClose={() => setShowForm(false)}
        />
      )}
    </section>
  );
};

export default Services;
