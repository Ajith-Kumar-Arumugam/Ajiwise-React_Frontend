// src/components/Dashboard.jsx
import React, { useState, useEffect } from 'react';
import axios from 'axios';
import Swal from 'sweetalert2';
import { useNavigate } from 'react-router-dom';
import { FaEdit, FaTrash, FaPlus, FaMoneyBillWave, FaClock, FaCheckCircle } from 'react-icons/fa';
import './Dashboard.css';

const Dashboard = () => {
  const [user, setUser] = useState(null);
  const [users, setUsers] = useState([]);
  const [cashFlow, setCashFlow] = useState([]);
  const [loanDetails, setLoanDetails] = useState(null);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  const token = localStorage.getItem('ajiwise-token');
  const loggedInUser = JSON.parse(localStorage.getItem('ajiwise-user'));

  useEffect(() => {
    if (!loggedInUser || !token) {
      navigate('/login');
      return;
    }

    const fetchData = async () => {
      try {
        const config = {
          headers: { Authorization: `Bearer ${token}` },
        };
        const userRes = await axios.get('http://localhost:5000/api/auth/me', config);
        setUser(userRes.data);

        if (userRes.data.role === 'admin') {
          const [usersRes, cashFlowRes] = await Promise.all([
            axios.get('http://localhost:5000/api/dashboard/users', config),
            axios.get('http://localhost:5000/api/dashboard/cash-flow', config)
          ]);
          setUsers(usersRes.data);
          setCashFlow(cashFlowRes.data);
        } else {
          const loanRes = await axios.get('http://localhost:5000/api/dashboard/my-loan', config);
          setLoanDetails(loanRes.data);
        }
      } catch (err) {
        console.error('Failed to fetch dashboard data:', err);
        Swal.fire('Error', 'Failed to load dashboard data. Please log in again.', 'error');
        localStorage.clear();
        navigate('/login');
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, [navigate, loggedInUser, token]);

  const handleUpdateUser = async (userId) => {
    navigate(`/profile/${userId}`);
  };

  const handleDeleteUser = async (userId) => {
    Swal.fire({
      title: 'Are you sure?',
      text: "You won't be able to revert this!",
      icon: 'warning',
      showCancelButton: true,
      confirmButtonColor: '#d33',
      cancelButtonColor: '#3085d6',
      confirmButtonText: 'Yes, delete it!'
    }).then(async (result) => {
      if (result.isConfirmed) {
        try {
          const config = {
            headers: { Authorization: `Bearer ${token}` },
          };
          await axios.delete(`http://localhost:5000/api/dashboard/users/${userId}`, config);
          setUsers(users.filter(u => u._id !== userId));
          Swal.fire('Deleted!', 'User has been deleted.', 'success');
        } catch (err) {
          Swal.fire('Error', 'Failed to delete user.', 'error');
        }
      }
    });
  };

  const handleCreateUser = async () => {
    navigate('/register');
  };

  const handleApproveLoan = async (userId) => {
    const { value: loanDetailsInput } = await Swal.fire({
      title: 'Approve Loan',
      html:
        '<input id="swal-input1" class="swal2-input" placeholder="Loan Amount (e.g., 5000)">' +
        '<input id="swal-input2" class="swal2-input" placeholder="Duration (months, e.g., 12)">',
      focusConfirm: false,
      preConfirm: () => {
        const amount = document.getElementById('swal-input1').value;
        const duration = document.getElementById('swal-input2').value;
        if (!amount || !duration) {
          Swal.showValidationMessage('Please enter amount and duration');
          return false;
        }
        return { amount, duration };
      }
    });

    if (loanDetailsInput) {
      try {
        const config = {
          headers: { Authorization: `Bearer ${token}` },
        };
        const payload = {
          loanAmount: parseFloat(loanDetailsInput.amount),
          loanDuration: parseInt(loanDetailsInput.duration),
        };
        await axios.post(`http://localhost:5000/api/dashboard/approve-loan/${userId}`, payload, config);
        Swal.fire('Approved!', 'Loan has been approved successfully.', 'success');
        const usersRes = await axios.get('http://localhost:5000/api/dashboard/users', config);
        setUsers(usersRes.data);
      } catch (err) {
        Swal.fire('Error', 'Failed to approve loan.', 'error');
      }
    }
  };

  const handleCollectCash = async (userId) => {
    const { value: cashAmount } = await Swal.fire({
      title: 'Collect Cash',
      input: 'number',
      inputLabel: 'Amount to collect',
      inputPlaceholder: 'Enter amount',
      inputValidator: (value) => {
        if (!value) return 'You need to enter an amount!';
      }
    });

    if (cashAmount) {
      try {
        const config = {
          headers: { Authorization: `Bearer ${token}` },
        };
        const payload = { amount: parseFloat(cashAmount), type: 'in' };
        await axios.post('http://localhost:5000/api/dashboard/cash-flow', payload, config);
        Swal.fire('Success', `Collected ${cashAmount} from user.`, 'success');
      } catch (err) {
        Swal.fire('Error', 'Failed to record cash collection.', 'error');
      }
    }
  };

  const handleMakePayment = async () => {
    Swal.fire('Payment', 'This feature is a placeholder. You can implement a payment gateway here.', 'info');
  };

  if (loading) {
    return <div className="loading-container">Loading Dashboard...</div>;
  }
  
  if (!user) {
    return <div className="loading-container">Please log in to view the dashboard.</div>;
  }

  if (user.role === 'admin') {
    return (
      <div className="admin-dashboard">
        <h1 className="dashboard-title">Admin Dashboard</h1>

        <div className="dashboard-summary">
          <div className="summary-card">
            <h3 className="card-title">Total Users</h3>
            <p className="card-value">{users.length}</p>
            <FaUser className="card-icon user-icon" />
          </div>

          <div className="summary-card">
            <h3 className="card-title">Total Cash In</h3>
            <p className="card-value">${cashFlow.filter(c => c.type === 'in').reduce((acc, curr) => acc + curr.amount, 0).toFixed(2)}</p>
            <FaMoneyBillWave className="card-icon cash-icon" />
          </div>

          <div className="summary-card add-user-card">
            <h3 className="card-title">Add New User</h3>
            <button onClick={handleCreateUser} className="add-user-btn">
              <FaPlus />
            </button>
          </div>
        </div>
        
        <div className="user-management">
          <h2 className="section-title">User Management</h2>
          <div className="table-responsive">
            <table className="user-table">
              <thead>
                <tr>
                  <th>Name</th>
                  <th>Email</th>
                  <th>Role</th>
                  <th className="text-center">Loan Status</th>
                  <th className="text-center">Actions</th>
                </tr>
              </thead>
              <tbody>
                {users.map((u) => (
                  <tr key={u._id}>
                    <td>{u.name}</td>
                    <td>{u.email}</td>
                    <td>{u.role}</td>
                    <td className="text-center">
                      {u.loan && u.loan.isApproved ? (
                        <span className="status-approved">Approved</span>
                      ) : (
                        <span className="status-pending">Pending</span>
                      )}
                    </td>
                    <td className="text-center">
                      <div className="action-buttons">
                        <button onClick={() => handleUpdateUser(u._id)} className="action-btn edit-btn"><FaEdit /></button>
                        <button onClick={() => handleDeleteUser(u._id)} className="action-btn delete-btn"><FaTrash /></button>
                        {!u.loan?.isApproved && (
                          <button onClick={() => handleApproveLoan(u._id)} className="action-btn approve-btn"><FaCheckCircle /></button>
                        )}
                        {u.loan?.isApproved && (
                          <button onClick={() => handleCollectCash(u._id)} className="action-btn collect-btn"><FaMoneyBillWave /></button>
                        )}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    );
  }

  if (user.role === 'user') {
    return (
      <div className="user-dashboard">
        <div className="user-dashboard-card">
          <h1 className="dashboard-title text-center">My Dashboard</h1>

          {loanDetails && loanDetails.isApproved ? (
            <div className="loan-info-section">
              <div className="loan-details-card">
                <h3 className="card-title">Loan Details</h3>
                <div className="loan-grid">
                  <div>
                    <p className="loan-label">Loan Amount:</p>
                    <p className="loan-value">${loanDetails.loanAmount.toFixed(2)}</p>
                  </div>
                  <div>
                    <p className="loan-label">Loan Duration:</p>
                    <p className="loan-value">{loanDetails.loanDuration} Months</p>
                  </div>
                  <div>
                    <p className="loan-label">Monthly Payment:</p>
                    <p className="loan-value">
                      ${(loanDetails.loanAmount / loanDetails.loanDuration).toFixed(2)}
                    </p>
                  </div>
                  <div>
                    <p className="loan-label">Approved Date:</p>
                    <p className="loan-value-date">{new Date(loanDetails.approvalDate).toLocaleDateString()}</p>
                  </div>
                </div>
              </div>

              <div className="payment-card">
                <h3 className="card-title">Make a Payment</h3>
                <button onClick={handleMakePayment} className="pay-now-btn">
                  Pay Now
                </button>
              </div>
            </div>
          ) : (
            <div className="no-loan-card">
              <h3 className="no-loan-title">No active loans found.</h3>
              <p className="no-loan-text">
                Please contact an administrator to apply for a loan.
              </p>
            </div>
          )}
        </div>
      </div>
    );
  }

  return null;
};

export default Dashboard;
