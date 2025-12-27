import React from 'react';
import './InspirasiSection.css';

const InspirasiSection = () => {
  const articles = [
    {
      title: '4 Ide Mix & Match Denim yang Antimainstream!',
      description: "Let's bring denim to the next level!",
      bgColor: '#2C3E50',
      image: 'https://picsum.photos/id/129/400/600'
    },
    {
      title: 'Safari In Town!',
      description: 'Mau dapatkan koleksi favoritmu dengan warna-warna earth tone? Salestock udah menyi...',
      bgColor: '#D4A574',
      image: 'https://picsum.photos/id/175/400/600'
    },
    {
      title: 'Kondangan Nggak Harus Pakai Dress, Ide Mix & Match Ini Buktinya!',
      description: 'Biar gaya kondangan nggak itu-itu aja!',
      bgColor: '#556B2F',
      image: 'https://picsum.photos/id/201/400/600'
    },
    {
      title: 'Show them the LadyBoss!',
      description: 'Pintar padu padan unsur playful dan profesional, saatnya tampil memukau penuh pe...',
      bgColor: '#BC8F8F',
      image: 'https://picsum.photos/id/288/400/600'
    },
    {
      title: 'Hijabers, Yuk Tampil Classy dengan Monochrome Look!',
      description: "'Sulap' gayamu jadi chic dalam sekejap!",
      bgColor: '#708090',
      image: 'https://picsum.photos/id/366/400/600'
    }
  ];

  return (
    <div className="inspirasi-section">
      <div className="inspirasi-container">
        <div className="inspirasi-header">
          <h2>Inspirasi</h2>
          <a href="/inspirasi" className="view-all">LIHAT SEMUA</a>
        </div>
        <div className="inspirasi-grid">
          {articles.map((article, index) => (
            <a
              key={index}
              href="#"
              className="inspirasi-card"
            >
              <div className="inspirasi-image">
                <img src={article.image} alt={article.title} />
              </div>
              <div className="inspirasi-content">
                <h3>{article.title}</h3>
                <p>{article.description}</p>
              </div>
            </a>
          ))}
        </div>
      </div>
    </div>
  );
};

export default InspirasiSection;
