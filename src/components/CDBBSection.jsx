import React from 'react';
import './CDBBSection.css';

const CDBBSection = () => {
  return (
    <div className="cdbb-section">
      <div className="cdbb-container">
        <div className="cdbb-content">
          <h2>Coba Dulu Baru Bayar!</h2>
          <p>Layanan ini gratis, untuk semua jenis pembayaran di 119 kota di Indonesia.</p>
          <a href="#" className="cdbb-link">Selengkapnya</a>
        </div>
        <div className="cdbb-image">
          <img src="https://picsum.photos/id/91/600/600" alt="Coba Dulu Baru Bayar" />
        </div>
      </div>
    </div>
  );
};

export default CDBBSection;
