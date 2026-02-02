import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import './Agents.css';
import Swal from 'sweetalert2';
import axios from 'axios';
import AG3 from '../assets/Ag3.jpg';
import AG2 from '../assets/Ag1.jpg';
import AG1 from '../assets/Ag4.jpg';
import AG4 from '../assets/Ag2.jpg';

const agentsData = [
  {
    id: 'Aji101',
    name: 'Ajith Kumar',
    department: 'Loan Approval',
    image: AG3,
    email: 'ajith7aak@gmail.com',
    experience: '5 Years in Housing Loans',
  },
  {
    id: 'Aji102',
    name: 'Thamana Thangaraj',
    department: 'Insurance',
    image: AG2,
    email: 'ajith7aak@gmail.com',
    experience: '3 Years in Health & Life Policies',
  },
  {
    id: 'Aji103',
    name: 'Vijay Kumar',
    department: 'Credit Analysis',
    image: AG1,
    email: 'ajith7aak@gmail.com',
    experience: '6 Years in Risk Assessment',
  },
  {
    id: 'Aji104',
    name: 'Nayantharanaya',
    department: 'Customer Support',
    image: AG4,
    email: 'ajith7aak@gmail.com',
    experience: '8 Years in Call Assessment',
  }
];

const Agents = () => {
  const navigate = useNavigate();
  const [selectedAgent, setSelectedAgent] = useState(null);
  const [reportText, setReportText] = useState('');
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [currentUser, setCurrentUser] = useState(null);
  const [showInquiryForm, setShowInquiryForm] = useState(false);
  const [inquiryForm, setInquiryForm] = useState({
    name: '',
    email: '',
    phone: '',
    message: ''
  });

  useEffect(() => {
    const fetchUser = async () => {
      const token = localStorage.getItem('token');
      if (token) {
        try {
          const config = {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          };
          const res = await axios.get('http://localhost:5000/api/auth/me', config);
          setCurrentUser(res.data);
          setIsLoggedIn(true);
          // Fetch செய்யப்பட்ட விவரங்களை inquiryForm state-ல் நிரப்பவும்
          setInquiryForm(prevForm => ({
            ...prevForm,
            name: res.data.name,
            email: res.data.email,
            // phone விவரம் database-ல் இருந்தால், அதையும் நிரப்பலாம்
            phone: res.data.phone || '', 
          }));
        } catch (err) {
          console.error('Error fetching user:', err);
          setIsLoggedIn(false);
          localStorage.removeItem('token');
        }
      } else {
        setIsLoggedIn(false);
      }
    };
    fetchUser();
  }, []);

  const handleInquirySubmit = async (e) => {
    e.preventDefault();
    
    let inquiryData = {};

    if (isLoggedIn) {
      // If logged in, use user details from state
      inquiryData = {
        name: currentUser.name,
        email: currentUser.email,
        phone: inquiryForm.phone,
        message: reportText,
        agentName: selectedAgent.name,
        agentEmail: selectedAgent.email,
      };
    } else {
      // If not logged in, use details from the inquiry form
      inquiryData = {
        name: inquiryForm.name,
        email: inquiryForm.email,
        phone: inquiryForm.phone,
        message: reportText,
        agentName: selectedAgent.name,
        agentEmail: selectedAgent.email,
      };
    }

    try {
      const token = localStorage.getItem('token');
      const config = token ? { headers: { Authorization: `Bearer ${token}` } } : {};

      await axios.post('http://localhost:5000/api/inquiry', inquiryData, config);

      Swal.fire('Submitted!', `Your inquiry has been sent to ${selectedAgent.name}.`, 'success');
      setSelectedAgent(null);
      setReportText('');
      setShowInquiryForm(false);
    } catch (error) {
      console.error('Error submitting inquiry:', error);
      Swal.fire('Error', error.response?.data?.error || 'Failed to send inquiry.', 'error');
    }
  };

  const handleInitialSubmit = (e) => {
    e.preventDefault();

    if (isLoggedIn) {
      // If logged in, submit inquiry directly
      handleInquirySubmit(e);
    } else {
      // If not logged in, show the pop-up form
      setInquiryForm(prev => ({ ...prev, message: reportText }));
      setShowInquiryForm(true);
    }
  };

  return (
    <div className="agents-page">
      <h2>Meet Our Experts</h2>
      <div className="agent-cards">
        {agentsData.map(agent => (
          <div key={agent.id} className="agent-card" onClick={() => setSelectedAgent(agent)}>
            <img src={agent.image} alt={agent.name} />
            <h3>{agent.name}</h3>
            <p>{agent.department}</p>
          </div>
        ))}
      </div>

      {selectedAgent && (
        <div className="agent-detail-box">
          <div className="agent-image">
            <img src={selectedAgent.image} alt={selectedAgent.name} />
          </div>
          <div className="agent-info">
            <h3>{selectedAgent.name}</h3>
            <p><strong>ID:</strong> {selectedAgent.id}</p>
            <p><strong>Department:</strong> {selectedAgent.department}</p>
            <p><strong>Experience:</strong> {selectedAgent.experience}</p>
            
            <form className="agent-report-form" onSubmit={handleInitialSubmit}>
              <label>Message</label>
              <textarea
                placeholder="Write your message here..."
                value={reportText}
                onChange={(e) => setReportText(e.target.value)}
                required
              />
              <div className="form-buttons">
                <button type="submit">Submit</button>
                <button type="button" onClick={() => setSelectedAgent(null)}>Cancel</button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Inquiry Form Overlay (only for non-logged-in users) */}
      {showInquiryForm && (
        <div className="inquiry-form-overlay">
          <form className="inquiry-form" onSubmit={handleInquirySubmit}>
            <button type="button" className="close-btn" onClick={() => setShowInquiryForm(false)}>&times;</button>
            <h3>Contact {selectedAgent.name}</h3>
            <p>Please provide your details so the agent can get back to you.</p>
            <label>Your Name</label>
            <input 
              type="text" 
              placeholder="Your Name" 
              value={inquiryForm.name} 
              onChange={(e) => setInquiryForm({ ...inquiryForm, name: e.target.value })} 
              readOnly={isLoggedIn} // Logged-in பயனர் விவரங்களை மாற்ற முடியாது
              required 
            />
            <label>Your Email</label>
            <input 
              type="email" 
              placeholder="Your Email" 
              value={inquiryForm.email} 
              onChange={(e) => setInquiryForm({ ...inquiryForm, email: e.target.value })} 
              readOnly={isLoggedIn} // Logged-in பயனர் விவரங்களை மாற்ற முடியாது
              required 
            />
            <label>Your Phone (Optional)</label>
            <input type="tel" placeholder="Your Phone Number" value={inquiryForm.phone} onChange={(e) => setInquiryForm({ ...inquiryForm, phone: e.target.value })} />
            <div className="form-buttons">
              <button type="submit">Send Inquiry</button>
            </div>
          </form>
        </div>
      )}

      <div className="nav-buttons">
        <button onClick={() => navigate('/services')} className="nav-btn back-btn">← Back to Services</button>
      </div>
    </div>
  );
};

export default Agents;
