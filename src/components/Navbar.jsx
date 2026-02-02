// src/components/Navbar.jsx
import React, { useState, useEffect } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import Swal from 'sweetalert2';
import './Navbar.css';
import logo from '../assets/Navlogo-1.png';
import { FaUser } from 'react-icons/fa';

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [user, setUser] = useState(null);

  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    const storedUser = localStorage.getItem("ajiwise-user");
    if (storedUser) setUser(JSON.parse(storedUser));
    else setUser(null);
  }, [location]);

  const handleLogout = () => {
    Swal.fire({
      title: 'Are you sure?',
      text: 'You will be logged out.',
      icon: 'warning',
      showCancelButton: true,
      confirmButtonText: 'Yes, log out!',
      cancelButtonText: 'Cancel'
    }).then((result) => {
      if (result.isConfirmed) {
        localStorage.removeItem("ajiwise-user");
        localStorage.removeItem("ajiwise-token");
        setDropdownOpen(false);
        setUser(null);
        Swal.fire('Logged Out!', 'You have been logged out successfully.', 'success');
        navigate("/");
      }
    });
  };

  const toggleDropdown = (e) => {
    e.stopPropagation();
    setDropdownOpen(!dropdownOpen);
  };

  useEffect(() => {
    const closeDropdown = (e) => {
      if (dropdownOpen && !e.target.closest('.user-menu')) {
        setDropdownOpen(false);
      }
    };
    document.addEventListener('click', closeDropdown);
    return () => document.removeEventListener('click', closeDropdown);
  }, [dropdownOpen]);

  return (
    <nav className="navbar">
      <div className="container">
        <Link to="/"><img src={logo} alt="Ajiwise Logo" className="nav-logo" /></Link>

        <button className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)}>
          ☰
        </button>

        <ul className={`nav-links ${menuOpen ? 'open' : ''}`}>
          <li><Link to="/">Home</Link></li>
          <li><Link to="/services">Services</Link></li>
          <li><Link to="/agents">Agents</Link></li>
          {user && <li><Link to="/dashboard">Dashboard</Link></li>}

          <li className="user-menu" onClick={toggleDropdown}>
            <span className="user-toggle">
              <FaUser style={{ marginRight: '5px' }} />
              {user ? `Hi, ${user.name.split(' ')[0]}` : "User"}
            </span>
            {dropdownOpen && (
              <div className="dropdown">
                {user ? (
                  <>
                    <Link to="/profile">Profile</Link>
                    <button
                      onClick={handleLogout}
                      style={{
                        border: "none",
                        background: "none",
                        color: "inherit",
                        padding: "10px 15px",
                        textAlign: "left",
                        width: "100%",
                        cursor: "pointer",
                      }}
                    >
                      Logout
                    </button>
                  </>
                ) : (
                  <>
                    <Link to="/login">Login</Link>
                    <Link to="/register">Register</Link>
                  </>
                )}
              </div>
            )}
          </li>
        </ul>
      </div>
    </nav>
  );
};

export default Navbar;
