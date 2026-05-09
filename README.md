# Abaya Store E-Commerce Frontend

A comprehensive React + Vite e-commerce frontend for an Islamic fashion store with modern features and responsive design.

## Features

✨ **Modern Tech Stack**
- React 18 with TypeScript
- Vite for ultra-fast builds
- Redux Toolkit for state management
- React Router v6 for navigation
- Tailwind CSS for styling

🛍️ **E-Commerce Features**
- Product listing with filtering and search
- Product detail pages
- Shopping cart management
- Multi-step checkout process
- Order management

👤 **User Management**
- Authentication (login/register)
- Role-based access (customer/admin)
- User dashboard

🎛️ **Admin Panel**
- Dashboard with stats
- Product management
- Order management
- User management

🎨 **UI/UX**
- Responsive design (mobile, tablet, desktop)
- Reusable components
- Tailwind CSS styling
- Lucide React icons

## Project Structure

```
src/
├── pages/                 # Page components
│   ├── Home.tsx
│   ├── Products.tsx
│   ├── ProductDetail.tsx
│   ├── Cart.tsx
│   ├── Checkout.tsx
│   ├── Login.tsx
│   ├── Register.tsx
│   └── Admin.tsx
├── features/             # Feature-based modules
│   ├── products/         # Products feature
│   │   └── productsSlice.ts
│   ├── cart/            # Cart feature
│   │   └── cartSlice.ts
│   ├── auth/            # Authentication feature
│   │   └── authSlice.ts
│   └── admin/           # Admin feature
│       └── adminSlice.ts
├── components/           # Reusable components
│   └── common/
│       ├── Navbar.tsx
│       ├── Footer.tsx
│       └── ProductCard.tsx
├── store/               # Redux store configuration
│   └── index.ts
├── services/            # API services
│   └── api.ts
├── hooks/               # Custom React hooks
│   └── index.ts
├── types/               # TypeScript types
│   └── index.ts
├── App.tsx              # Main app component
├── main.tsx             # Entry point
└── index.css            # Global styles
```

## Installation

### Prerequisites
- Node.js 18+ and npm

### Setup

1. **Navigate to project directory**
```bash
cd abaya_store
```

2. **Install dependencies**
```bash
npm install
```

3. **Start development server**
```bash
npm run dev
```

The application will open at `http://localhost:3000`

## Available Scripts

```bash
# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview

# Run type checking
npm run type-check

# Run linter
npm run lint
```

## Configuration

### Environment Variables

Create a `.env` file in the root directory:

```env
VITE_API_URL=http://localhost:3001/api
VITE_APP_NAME=Abaya Store
VITE_APP_DESCRIPTION=Premium Islamic Fashion for Women
```

### API Integration

The project uses Axios for API calls. Update the API base URL in `src/services/api.ts`:

```typescript
const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:3001/api'
```

## API Endpoints Expected

### Products
- `GET /api/products` - Get all products
- `GET /api/products/:id` - Get product by ID
- `GET /api/products/search?q=query` - Search products
- `GET /api/products/category/:category` - Get products by category

### Authentication
- `POST /api/auth/login` - User login
- `POST /api/auth/register` - User registration
- `POST /api/auth/logout` - User logout
- `GET /api/auth/me` - Get current user

### Orders
- `GET /api/orders` - Get user orders
- `POST /api/orders` - Create order
- `GET /api/orders/:id` - Get order by ID
- `PUT /api/orders/:id` - Update order

### Admin
- `GET /api/admin/stats` - Get dashboard stats
- `GET /api/admin/orders` - Get all orders
- `GET /api/admin/users` - Get all users
- `GET /api/admin/products` - Get all products
- `POST /api/admin/products` - Create product
- `PUT /api/admin/products/:id` - Update product
- `DELETE /api/admin/products/:id` - Delete product

## Mock Data

The application includes mock data for development. To use real API data, replace the mock data in:
- `src/pages/Products.tsx`
- `src/pages/ProductDetail.tsx`

## Demo Credentials

For testing the authentication:
- **Customer**: demo@example.com / any password
- **Admin**: admin@example.com / any password

## State Management (Redux)

### Store Slices

**Products Slice**
- Actions: setProducts, setSelectedProduct, setCategory, setPriceRange, setSearchTerm
- State: items, selectedProduct, filters, loading, error

**Cart Slice**
- Actions: addToCart, removeFromCart, updateQuantity, clearCart
- State: items, total, itemCount

**Auth Slice**
- Actions: setUser, logout, setError, clearError
- State: user, isAuthenticated, loading, error

**Admin Slice**
- Actions: setOrders, setStats, updateOrderStatus
- State: orders, stats, loading, error

## Customization

### Colors
Modify Tailwind configuration in `tailwind.config.js`:
```javascript
colors: {
  primary: {
    50: '#faf5ff',
    600: '#9333ea',
    700: '#7e22ce',
  },
}
```

### Fonts
Update font configuration in `tailwind.config.js` and `index.css`

### Components
Create new components in `src/components/` and export from index files

## Build & Deployment

### Production Build
```bash
npm run build
```

This generates an optimized build in the `dist` folder.

### Deploy to Vercel
```bash
npm i -g vercel
vercel
```

### Deploy to Netlify
```bash
npm i -g netlify-cli
netlify deploy --prod --dir=dist
```

## Performance Optimizations

- Code splitting with React Router
- Lazy loading components
- Optimized images
- CSS minification
- Production bundle analysis

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Contributing

1. Create a feature branch
2. Make your changes
3. Submit a pull request

## License

MIT License - feel free to use this project for personal or commercial purposes.

## Support

For issues and questions, please create an issue in the repository.

---

**Built with ❤️ using React + Vite**
