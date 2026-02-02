// src/components/Partners.jsx
import React from "react";
import Slider from "react-slick";
import "./Partners.css";
import i1 from '../assets/sbi.jpg';
import i2 from '../assets/hdfc.jpg';
import i3 from '../assets/icici.jpg';
import i4 from '../assets/bajaj.jpg';
import i5 from '../assets/tata.jpg';
import i6 from '../assets/idfc.jpg';

const partners = [
  { name: "SBI Bank", logo: i1 },
  { name: "HDFC Bank", logo: i2 },
  { name: "ICICI Bank", logo: i3 },
  { name: "Bajaj Finance", logo: i4 },
  { name: "Tata Capital", logo: i5 },
  { name: "IDFC First", logo: i6 },
];

const Partners = () => {
  return (
    <section className="partners" id="partners">
      <h2>Our Tie-up Partners</h2>
      <div className="partner-marquee">
        <div className="partner-track">
          {partners.map((partner, index) => (
            <div className="partner-logo" key={index}>
              <img src={partner.logo} alt={partner.name} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Partners;