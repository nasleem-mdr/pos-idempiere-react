import React, { useState, useEffect } from 'react';
import '../css/ProductList.css';

const ProductList = ({ onNavigate }) => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  
  // State untuk Search & Pagination
  const [searchTerm, setSearchTerm] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 10;

  useEffect(() => {
    const fetchProducts = async () => {
      const token = localStorage.getItem('token');
      try {
        const res = await fetch('/api/v1/models/m_product?row_count=50', {
          headers: { 'Authorization': `Bearer ${token}` }
        });
        const data = await res.json();
        setProducts(data.records || []);
      } catch (err) {
        console.error("Fetch error:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchProducts();
  }, []);

  // Logika Search
  const filteredProducts = products.filter(p => 
    p.Name.toLowerCase().includes(searchTerm.toLowerCase()) || 
    p.Value.toLowerCase().includes(searchTerm.toLowerCase())
  );

  // Logika Pagination
  const indexOfLastItem = currentPage * itemsPerPage;
  const indexOfFirstItem = indexOfLastItem - itemsPerPage;
  const currentItems = filteredProducts.slice(indexOfFirstItem, indexOfLastItem);
  const totalPages = Math.ceil(filteredProducts.length / itemsPerPage);

  if (loading) return <div className="loader">Mengambil data produk...</div>;

  return (
    <div className="product-page">
      <div className="product-header">
        <h2>Master Product</h2>
        <input 
          type="text" 
          className="search-input" 
          placeholder="Cari nama atau kode produk..." 
          onChange={(e) => {
            setSearchTerm(e.target.value);
            setCurrentPage(1); // Reset ke hal 1 saat mengetik
          }}
        />
      </div>

      <table className="product-table">
        <thead>
          <tr>
            <th>SKU</th>
            <th>Nama Produk</th>
            <th className="hide-mobile">Deskripsi</th>
            <th>Aksi</th>
          </tr>
        </thead>
        <tbody>
          {currentItems.map((p) => (
            <tr key={p.id}>
              <td><span className="sku-badge">{p.Value}</span></td>
              <td>{p.Name}</td>
              <td className="hide-mobile">{p.Description || '-'}</td>
              <td>
                <button 
                  className="detail-btn"
                  onClick={() => onNavigate('product-detail', p.id)}
                >
                  Detail
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {/* Pagination Controls */}
      <div className="pagination">
        <button 
          disabled={currentPage === 1} 
          onClick={() => setCurrentPage(prev => prev - 1)}
        >
          Prev
        </button>
        <span>Halaman {currentPage} dari {totalPages || 1}</span>
        <button 
          disabled={currentPage === totalPages || totalPages === 0} 
          onClick={() => setCurrentPage(prev => prev + 1)}
        >
          Next
        </button>
      </div>
    </div>
  );
};

export default ProductList;