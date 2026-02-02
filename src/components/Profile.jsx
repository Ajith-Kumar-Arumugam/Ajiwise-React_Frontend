import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';
import Swal from 'sweetalert2';
import './Profile.css';

const Profile = () => {
  // Get the userId from the URL parameters
  const { userId } = useParams();
  const navigate = useNavigate();

  // Get the logged-in user's data and token from local storage
  const loggedInUser = JSON.parse(localStorage.getItem('ajiwise-user'));
  const token = localStorage.getItem('ajiwise-token');

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    userId: '',
    role: '',
  });
  const [loading, setLoading] = useState(true);
  const [isEditable, setIsEditable] = useState(false);

  useEffect(() => {
    // Redirect to login if no user is authenticated
    if (!loggedInUser || !token) {
      navigate('/login');
      return;
    }

    const fetchProfileData = async () => {
      try {
        const config = {
          headers: { Authorization: `Bearer ${token}` },
        };

        // If a userId is in the URL (for admin editing), fetch that user.
        // Otherwise, fetch the logged-in user's data.
        const idToFetch = userId || loggedInUser.id;
        const res = await axios.get(`http://localhost:5000/api/auth/profile/${idToFetch}`, config);

        setFormData(res.data);
        setLoading(false);

        // Allow editing if it's the logged-in user's profile or if the logged-in user is an admin
        setIsEditable(loggedInUser.id === idToFetch || loggedInUser.role === 'admin');
      } catch (err) {
        console.error('Failed to fetch profile data:', err);
        Swal.fire('Error', 'Failed to load profile data.', 'error');
        setLoading(false);
      }
    };
    fetchProfileData();
  }, [userId, navigate, loggedInUser, token]);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const config = {
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
      };

      // Use the correct user ID for the update operation
      const idToUpdate = userId || loggedInUser.id;
      await axios.put(`http://localhost:5000/api/auth/profile/${idToUpdate}`, formData, config);
      Swal.fire('Updated!', 'Profile has been updated successfully.', 'success');
      
      // Update the user data in local storage if the logged-in user's profile was updated
      if (idToUpdate === loggedInUser.id) {
        const updatedUser = { ...loggedInUser, ...formData };
        localStorage.setItem('ajiwise-user', JSON.stringify(updatedUser));
      }

      // If an admin updated a user's profile, navigate back to the dashboard
      if (loggedInUser.role === 'admin' && userId) {
        navigate('/dashboard');
      }

    } catch (err) {
      console.error('Failed to update profile:', err);
      Swal.fire('Error', 'Failed to update profile.', 'error');
    }
  };

  if (loading) {
    return <div className="profile-container">Loading profile...</div>;
  }

  return (
    <div className="profile-container">
      <div className="profile-card">
        <h2 className="profile-title">
          {userId ? `User Profile: ${formData.name}` : 'My Profile'}
        </h2>
        <form onSubmit={handleSubmit} className="profile-form">
          <div className="form-group">
            <label>Name</label>
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              disabled={!isEditable}
              className="profile-input"
            />
          </div>
          <div className="form-group">
            <label>Email</label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              disabled={!isEditable}
              className="profile-input"
            />
          </div>
          <div className="form-group">
            <label>User ID</label>
            <input
              type="text"
              name="userId"
              value={formData.userId}
              disabled
              className="profile-input"
            />
          </div>
          <div className="form-group">
            <label>Role</label>
            <input
              type="text"
              name="role"
              value={formData.role}
              disabled
              className="profile-input"
            />
          </div>
          {isEditable && (
            <button type="submit" className="profile-button">Update Profile</button>
          )}
        </form>
      </div>
    </div>
  );
};

export default Profile;
