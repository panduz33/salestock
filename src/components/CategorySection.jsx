import React from 'react';
import './CategorySection.css';

const CategorySection = () => {
  const categories = [
    { name: 'WANITA', url: '/products/category/women', color: '#FFE5EC', image: 'https://picsum.photos/id/64/300/300' },
    { name: 'MUSLIM WEAR', url: '/products/category/muslim-wear', color: '#E8F5E9', image: 'https://picsum.photos/id/152/300/300' },
    { name: 'BIG SIZE', url: '/products/category/big', color: '#FFF3E0', image: 'https://picsum.photos/id/338/300/300' },
    { name: 'IBU DAN ANAK', url: '/products/category/ibu-dan-anak', color: '#F3E5F5', image: 'https://picsum.photos/id/200/300/300' },
    { name: 'KOSMETIK', url: '/products/category/kecantikan', color: '#FFE0EC', image: 'https://picsum.photos/id/431/300/300' },
    { name: 'PRIA', url: '/products/category/men', color: '#E3F2FD', image: 'https://picsum.photos/id/342/300/300' },
    { name: 'DISKON', url: '/products/category/diskon', color: '#FFEBEE', image: 'https://picsum.photos/id/292/300/300' },
    { name: 'SEMUA KATEGORI', url: '/', color: '#F5F5F5', image: 'https://picsum.photos/id/225/300/300' }
  ];

  return (
    <div className="category-section">
      <div className="category-container">
        <div className="category-grid">
          {categories.map((category, index) => (
            <a
              key={index}
              href={category.url}
              className="category-card"
            >
              <div className="category-image">
                <img src={category.image} alt={category.name} />
              </div>
              <h3 className="category-name">{category.name}</h3>
            </a>
          ))}
        </div>
      </div>
    </div>
  );
};

export default CategorySection;
