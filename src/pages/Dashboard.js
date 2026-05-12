import React from 'react';
import '../css/Dashboard.css';

const Dashboard = () => {
  return (
    <div className="dashboard-content">
      <h1>Selamat Datang di iDempiere Dashboard</h1>
      <p>Koneksi API berhasil terjalin.</p>
      <div className="stats-grid">
        <div className="card">Total Sales: $0</div>
        <div className="card">Open Orders: 0</div>
      </div>
    </div>
  );
};

export default Dashboard;