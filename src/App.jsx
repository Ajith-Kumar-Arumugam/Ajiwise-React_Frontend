import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './components/HomePage';
import Services from './components/Services';
import Agents from './components/Agents';
// import Finance from './components/Finance';
import Login from './pages/Login';
import Register from './pages/Register';
import Profile from './components/Profile';
import Footer from './components/Footer';

function App() {
  return (
    <Router>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/services" element={<Services />} />
        <Route path="/agents" element={<Agents />} />
        {/* <Route path="/finance" element={<Finance />} /> */}
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/profile" element={<Profile />} />
      </Routes>
      <Footer/> 
    </Router>
  );
}

export default App;