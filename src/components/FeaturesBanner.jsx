import React from 'react';
import './FeaturesBanner.css';

const FeaturesBanner = () => {
  const features = [
    {
      title: 'REAL PICT',
      subtitle: 'SESUAI ASLI',
      icon: (
        <svg width="40" height="40" viewBox="0 0 40 40" fill="currentColor">
          <rect x="5" y="10" width="30" height="25" rx="2" stroke="currentColor" strokeWidth="2" fill="none"/>
          <circle cx="20" cy="20" r="6" />
        </svg>
      )
    },
    {
      title: 'COD',
      subtitle: 'SE-INDONESIA',
      icon: (
        <svg width="40" height="40" viewBox="0 0 40 40" fill="currentColor">
          <path d="M30 15H10v15h20V15z" stroke="currentColor" strokeWidth="2" fill="none"/>
          <path d="M20 20v5"/>
          <circle cx="20" cy="17" r="2"/>
        </svg>
      )
    },
    {
      title: 'GARANSI',
      subtitle: '30 HARI',
      icon: (
        <svg width="40" height="40" viewBox="0 0 40 40" fill="currentColor">
          <path d="M20 5L8 12v10c0 7.5 5 14 12 18 7-4 12-10.5 12-18V12L20 5z" stroke="currentColor" strokeWidth="2" fill="none"/>
          <path d="M15 20l3 3 7-7" stroke="currentColor" strokeWidth="2" fill="none"/>
        </svg>
      )
    }
  ];

  return (
    <div className="features-banner">
      <div className="features-container">
        {features.map((feature, index) => (
          <button key={index} className="feature-badge">
            <div className="feature-icon">{feature.icon}</div>
            <div className="feature-text">
              <div className="feature-title">{feature.title}</div>
              <div className="feature-subtitle">{feature.subtitle}</div>
            </div>
          </button>
        ))}
      </div>
    </div>
  );
};

export default FeaturesBanner;
