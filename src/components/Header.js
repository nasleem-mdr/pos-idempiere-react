import React from 'react';
import '../css/Header.css';

const Header = ({ user }) => {
  return (
    <header className="main-header">
      <div className="logo">
        iDempiere <span className="logo-light">React</span>
      </div>
      
      {user && (
        <div className="user-info">
          <span className="welcome-text">Halo, <strong>{user.userName}</strong></span>
          <button 
            className="logout-btn" 
            onClick={() => { localStorage.clear(); window.location.reload(); }}
          >
            Logout
          </button>
        </div>
      )}
    </header>
  );
};

export default Header;