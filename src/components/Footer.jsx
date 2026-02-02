import React from 'react';
import './Footer.css';
import { Link } from 'react-router-dom';
import logo from '../assets/logo-1.png';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-col">
        <img src={logo} alt="Footer Logo" className="footer-logo" />
      </div>
      <div className="footer-col">
        <h5>Contact Us</h5>
        <p>6,Rathinapuri,<br />Coimbatore, Tamil Nadu</p>
        <p>📞 +91 97916 45704</p>
        <a href="mailto:ajith7aak@gmail.com"><p>✉️ ajith7aak@gmail.com</p></a>
        
      </div>
      <div className="footer-col">
        <h5>Quick Links</h5>
        <div className="footer-links">
          <Link to="/">Home</Link>
          <Link to="/features">Services</Link> 
          <Link to="/agents">Agents</Link>     
          <Link to="/dashboard">Dashboard</Link> 
          <Link to="/contact">Contact</Link>
        </div>
      </div>
    </footer>
  );
};

export default Footer;