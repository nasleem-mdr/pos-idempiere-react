import React, { useState } from 'react';
import Header from './components/Header';
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import ProductList from './pages/ProductList';
// Nantinya Anda bisa buat file terpisah untuk ini
import ProductDetail from './pages/ProductDetail'; 
// ... import existing components
import LeftSide from './components/LeftSide';
import './App.css'; // Kita butuh CSS tambahan untuk layouting

function App() {
  const [user, setUser] = useState(null);
  const [currentPage, setCurrentPage] = useState('dashboard');
  const [selectedProductId, setSelectedProductId] = useState(null);

  const handleLogin = (userName) => setUser({ userName });
  const navigateTo = (page, id = null) => {
    setCurrentPage(page);
    if (id) setSelectedProductId(id);
  };

  return (
    <div className="App">
      <Header user={user} />
      
      {!user ? (
        <Login onLoginSuccess={handleLogin} />
      ) : (
        <div className="main-layout">
          <LeftSide currentPage={currentPage} onNavigate={navigateTo} />
          
          <main className="content-area">
            {currentPage === 'dashboard' && <Dashboard />}
            {currentPage === 'products' && <ProductList onNavigate={navigateTo} />}
            {currentPage === 'product-detail' && (
              <ProductDetail 
                productId={selectedProductId} 
                onBack={() => setCurrentPage('products')} 
              />
            )}
          </main>
        </div>
      )}
    </div>
  );
}

export default App;