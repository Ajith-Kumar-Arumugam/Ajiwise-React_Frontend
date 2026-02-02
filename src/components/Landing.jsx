import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom"; // Link component ஐ இங்கே import செய்யவும்
import "./Landing.css";
import Slide1 from "../public/images/slide1.jpg";
import Slide2 from "../public/images/slide2.jpg";
import Slide3 from "../public/images/slide3.jpg";

const slides = [
  {
    image: Slide1,
    text: "Secure your tomorrow with Ajiwise."
  },
  {
    image: Slide2,
    text: "Financial freedom starts here."
  },
  {
    image: Slide3,
    text: "Invest in your dreams with Ajiwise."
  }
];

const Landing = () => {
  const [current, setCurrent] = useState(0);
  const [user, setUser] = useState(null); 

  useEffect(() => {
    
    const storedUser = localStorage.getItem("ajiwise-user");
    if (storedUser) {
      try {
        setUser(JSON.parse(storedUser));
      } catch (e) {
        console.error("Failed to parse user data from localStorage", e);
        setUser(null);
      }
    } else {
      setUser(null);
    }

    const interval = setInterval(() => {
      setCurrent((prev) => (prev + 1) % slides.length);
    }, 2000);
    return () => clearInterval(interval);
  }, []); 

  return (
    <div
      className="landing-slide"
      style={{ backgroundImage: `url(${slides[current].image})` }}
    >
      <div className="landing-overlay">
        <h1 className="landing-text">{slides[current].text}</h1>
        
        {!user && (
          <Link to="/login" className="landing-btn">
            Get Started
          </Link>
        )}
      </div>
    </div>
  );
};

export default Landing;