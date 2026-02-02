import React from 'react';
import './WhyChoose.css';
import chooseImage from '../assets/slide4.jpg';

const WhyChoose = () => {
  return (
    <section className="choose-section" id="why">
      <div className="choose-left">
        <h2 className="choose-title animate-title">Why Choose <span className="aji-text">Ajiwise</span>?</h2>
        <ul className="choose-points">
          <li><i className="fas fa-percent"></i> Lowest Interest Rates in Market</li>
          <li><i className="fas fa-clock"></i> Instant Loan Approvals within Minutes</li>
          <li><i className="fas fa-lock"></i> Safe, Transparent, and Secured Process</li>
          <li><i className="fas fa-headset"></i> Friendly Support Team Available 24/7</li>
          <li><i className="fas fa-globe"></i> Trusted by 10,000+ Users Across India</li>
        </ul>
      </div>
      <div className="choose-right">
        <img src={chooseImage} alt="Why Choose Ajiwise" className="choose-img bounce-img" />
      </div>
    </section>
  );
};

export default WhyChoose;