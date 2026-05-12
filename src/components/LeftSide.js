import React from 'react';
import '../css/LeftSide.css';

const LeftSide = ({ currentPage, onNavigate }) => {
  const menuItems = [
    { id: 'dashboard', label: 'Dashboard', icon: '📊' },
    { id: 'products', label: 'Master Product', icon: '📦' },
  ];

  return (
    <aside className="left-side">
      <div className="sidebar-header">
        <h3>Menu Utama</h3>
      </div>
      <nav className="sidebar-nav">
        {menuItems.map((item) => (
          <button
            key={item.id}
            className={`nav-item ${currentPage === item.id || (item.id === 'products' && currentPage === 'product-detail') ? 'active' : ''}`}
            onClick={() => onNavigate(item.id)}
          >
            <span className="nav-icon">{item.icon}</span>
            <span className="nav-label">{item.label}</span>
          </button>
        ))}
      </nav>
      <div className="sidebar-footer">
        <small>iDempiere v1.0</small>
      </div>
    </aside>
  );
};

export default LeftSide;