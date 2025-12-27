import React from 'react';
import Header from './components/Header';
import HeroBanner from './components/HeroBanner';
import CategorySection from './components/CategorySection';
import FeaturesBanner from './components/FeaturesBanner';
import PromoSection from './components/PromoSection';
import CDBBSection from './components/CDBBSection';
import InspirasiSection from './components/InspirasiSection';
import ChatWidget from './components/ChatWidget';
import './App.css';

function App() {
  return (
    <div className="app">
      <Header />
      <main>
        <HeroBanner />
        <CategorySection />
        <FeaturesBanner />
        <PromoSection />
        <CDBBSection />
        <InspirasiSection />
      </main>
      <footer className="footer">
        <div className="footer-container">
          <div className="footer-content">
            <div className="footer-section">
              <h3>Tentang Salestock</h3>
              <p>Platform fashion online terpercaya dengan layanan Coba Dulu Baru Bayar</p>
            </div>
            <div className="footer-section">
              <h3>Layanan</h3>
              <ul>
                <li><a href="#">Cara Belanja</a></li>
                <li><a href="#">Pembayaran</a></li>
                <li><a href="#">Pengiriman</a></li>
                <li><a href="#">Pengembalian</a></li>
              </ul>
            </div>
            <div className="footer-section">
              <h3>Hubungi Kami</h3>
              <ul>
                <li><a href="#">Customer Service</a></li>
                <li><a href="#">FAQ</a></li>
                <li><a href="#">Kontak</a></li>
              </ul>
            </div>
          </div>
          <div className="footer-bottom">
            <p>&copy; 2024 Salestock.com - All Rights Reserved</p>
          </div>
        </div>
      </footer>
      <ChatWidget />
    </div>
  );
}

export default App;
