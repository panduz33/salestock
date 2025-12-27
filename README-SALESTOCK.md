# Salestock Clone - React Application

A React-based clone of the Salestock.com e-commerce website, featuring modern design and responsive layout.

## Features

### Implemented Components

1. **Header Component**
   - Logo and branding
   - Search bar with search functionality
   - Navigation menu with icons (Belanja, Eksplor, Inspirasi, Wishlist, Keranjang, Sista)
   - Sticky header that stays at the top while scrolling

2. **Hero Banner**
   - Eye-catching gradient background
   - Call-to-action button
   - Promotional messaging

3. **Category Section**
   - 8 product categories (Wanita, Muslim Wear, Big Size, Ibu dan Anak, Kosmetik, Pria, Diskon, Semua Kategori)
   - Color-coded category cards
   - Hover effects for better UX
   - Responsive grid layout

4. **Features Banner**
   - Three key features: Real Pict Sesuai Asli, COD Se-Indonesia, Garansi 30 Hari
   - Interactive badges with icons
   - Hover animations

5. **Promo Section**
   - "Promo Minggu Ini" heading
   - 5 promotional cards with different themes
   - Gradient overlays and hover effects

6. **CDBB (Coba Dulu Baru Bayar) Section**
   - Informational section about the try-before-buy service
   - Gradient background
   - Clear call-to-action link

7. **Inspirasi Section**
   - Blog/editorial content cards
   - 5 featured articles
   - "Lihat Semua" link to view more content
   - Responsive grid layout

8. **Footer**
   - Three-column layout with information sections
   - Links to various services and information
   - Copyright notice
   - Responsive design

## Tech Stack

- **React** - JavaScript library for building user interfaces
- **Vite** - Next-generation frontend tooling
- **CSS** - Custom styling with responsive design

## Design Features

- **Color Scheme**: Burgundy (#8B1538) as primary color, matching Salestock branding
- **Responsive Design**: Mobile-first approach with breakpoints for tablets and desktop
- **Hover Effects**: Interactive elements with smooth transitions
- **Modern Layout**: Grid and Flexbox for flexible, responsive layouts
- **Typography**: System fonts for optimal performance

## Getting Started

### Prerequisites

- Node.js (v14 or higher)
- npm or yarn

### Installation

1. Navigate to the project directory:
```bash
cd /Users/pandusetiawan/pandu-project/salestock
```

2. Install dependencies (already done):
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open your browser and visit:
```
http://localhost:5173
```

## Project Structure

```
src/
├── components/
│   ├── Header.jsx
│   ├── Header.css
│   ├── HeroBanner.jsx
│   ├── HeroBanner.css
│   ├── CategorySection.jsx
│   ├── CategorySection.css
│   ├── FeaturesBanner.jsx
│   ├── FeaturesBanner.css
│   ├── PromoSection.jsx
│   ├── PromoSection.css
│   ├── CDBBSection.jsx
│   ├── CDBBSection.css
│   ├── InspirasiSection.jsx
│   └── InspirasiSection.css
├── App.jsx
├── App.css
├── index.css
└── main.jsx
```

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build

## Future Enhancements

Potential features to add:

1. **Product Listing Page**
   - Product cards with images, prices, and ratings
   - Filtering and sorting functionality
   - Pagination

2. **Product Detail Page**
   - Product images gallery
   - Size and color selection
   - Add to cart functionality

3. **Shopping Cart**
   - Cart items management
   - Quantity adjustment
   - Price calculation

4. **User Authentication**
   - Login/Register functionality
   - User profile management
   - Order history

5. **Wishlist Functionality**
   - Save favorite items
   - Quick add to cart from wishlist

6. **Search Functionality**
   - Real-time search
   - Search suggestions
   - Search filters

7. **State Management**
   - Redux or Context API for global state
   - Shopping cart state
   - User authentication state

## Notes

- This is a front-end clone for demonstration purposes
- No backend functionality is implemented
- Images are placeholder icons/gradients
- All links are currently non-functional

## License

This is a demonstration project created for educational purposes.

## Author

Created as a Salestock.com clone project
