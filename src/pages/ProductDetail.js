import React, { useState, useEffect } from 'react';
import '../css/ProductList.css';

const ProductDetail = ({ productId, onBack }) => {
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchDetail = async () => {
      const token = localStorage.getItem('token');
      try {
        const res = await fetch(`/api/v1/models/m_product/${productId}`, {
          headers: { 
            'Authorization': `Bearer ${token}`,
            'Accept': 'application/json'
          }
        });
        const data = await res.json();
        setProduct(data);
      } catch (err) {
        console.error("Error detail:", err);
      } finally {
        setLoading(false);
      }
    };

    if (productId) fetchDetail();
  }, [productId]);

  /**
   * Fungsi untuk menangani data iDempiere yang bisa berupa string atau objek
   * Jika objek, kita ambil properti 'identifier' (teks yang manusiawi)
   */
  const safeRender = (val) => {
    if (val === null || val === undefined) return '-';
    if (typeof val === 'object') {
      return val.identifier || val.name || JSON.stringify(val);
    }
    return val;
  };

  if (loading) return <div className="loader">Memuat rincian produk...</div>;

  return (
    <div className="product-page">
      <div className="product-header">
        <button className="detail-btn" onClick={onBack} style={{ backgroundColor: '#666' }}>
          ← Kembali ke Daftar
        </button>
        <h2>Detail Produk</h2>
      </div>

      <div className="card" style={{ borderTop: '4px solid #2ecc71', marginTop: '20px', padding: '30px' }}>
        <div className="detail-grid">
          <div className="detail-item">
            <label style={{ color: '#999', fontSize: '12px' }}>NAMA PRODUK</label>
            <h1 style={{ margin: '5px 0 20px 0', color: '#2c3e50' }}>
              {safeRender(product?.Name)}
            </h1>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' }}>
            <div>
              <label style={{ color: '#999', fontSize: '12px' }}>SKU / VALUE</label>
              <p style={{ fontWeight: 'bold', fontSize: '18px' }}>
                {safeRender(product?.Value)}
              </p>
            </div>
            <div>
              <label style={{ color: '#999', fontSize: '12px' }}>KATEGORI PRODUK</label>
              <p style={{ fontWeight: 'bold', fontSize: '18px' }}>
                {safeRender(product?.M_Product_Category_ID)}
              </p>
            </div>
          </div>

          <div style={{ marginTop: '20px' }}>
            <label style={{ color: '#999', fontSize: '12px' }}>DESKRIPSI</label>
            <p style={{ lineHeight: '1.6', color: '#555' }}>
              {safeRender(product?.Description) || 'Tidak ada deskripsi.'}
            </p>
          </div>

          <div style={{ marginTop: '20px', display: 'flex', gap: '20px' }}>
            <div>
              <label style={{ color: '#999', fontSize: '12px' }}>SATUAN (UOM)</label>
              <p>{safeRender(product?.C_UOM_ID)}</p>
            </div>
            <div>
              <label style={{ color: '#999', fontSize: '12px' }}>TIPE PAJAK</label>
              <p>{safeRender(product?.C_TaxCategory_ID)}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetail;