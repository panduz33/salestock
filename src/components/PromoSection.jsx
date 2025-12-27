import React from 'react';
import './PromoSection.css';

const PromoSection = () => {
  const promos = [
    {
      title: 'BASCA',
      subtitle: 'Dibawah 90.000',
      bgColor: '#2C5F7C',
      image: 'https://picsum.photos/id/180/400/500'
    },
    {
      title: 'MORPHIDAE',
      subtitle: 'Disc up to 60%',
      bgColor: '#D4A5A5',
      image: 'https://picsum.photos/id/234/400/500'
    },
    {
      title: 'Wedges',
      subtitle: 'Special Price Rp149.000!',
      bgColor: '#87CEEB',
      image: 'https://picsum.photos/id/485/400/500'
    },
    {
      title: 'CHAMPION',
      subtitle: 'Koleksi Terbaru',
      bgColor: '#F4E4C1',
      image: 'https://picsum.photos/id/381/400/500'
    },
    {
      title: 'Bawahan',
      subtitle: 'Promo Spesial',
      bgColor: '#FFE4E1',
      image: 'https://picsum.photos/id/447/400/500'
    }
  ];

  return (
    <div className="promo-section">
      <div className="promo-container">
        <h2 className="promo-title">Promo Minggu Ini</h2>
        <div className="promo-grid">
          {promos.map((promo, index) => (
            <a
              key={index}
              href="#"
              className="promo-card"
              style={{ backgroundImage: `url(${promo.image})` }}
            >
              <div className="promo-overlay"></div>
              <div className="promo-content">
                <h3>{promo.title}</h3>
                <p>{promo.subtitle}</p>
              </div>
            </a>
          ))}
        </div>
      </div>
    </div>
  );
};

export default PromoSection;
