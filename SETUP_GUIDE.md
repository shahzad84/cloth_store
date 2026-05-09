# Project Setup Guide

## Full Folder Structure

```
abaya_store/
├── src/
│   ├── pages/
│   │   ├── Home.tsx
│   │   ├── Products.tsx
│   │   ├── ProductDetail.tsx
│   │   ├── Cart.tsx
│   │   ├── Checkout.tsx
│   │   ├── Login.tsx
│   │   ├── Register.tsx
│   │   ├── Admin.tsx
│   │   └── index.ts
│   │
│   ├── features/
│   │   ├── products/
│   │   │   └── productsSlice.ts
│   │   ├── cart/
│   │   │   └── cartSlice.ts
│   │   ├── auth/
│   │   │   └── authSlice.ts
│   │   └── admin/
│   │       └── adminSlice.ts
│   │
│   ├── components/
│   │   └── common/
│   │       ├── Navbar.tsx
│   │       ├── Footer.tsx
│   │       ├── ProductCard.tsx
│   │       └── index.ts
│   │
│   ├── store/
│   │   └── index.ts
│   │
│   ├── services/
│   │   └── api.ts
│   │
│   ├── hooks/
│   │   └── index.ts
│   │
│   ├── types/
│   │   └── index.ts
│   │
│   ├── App.tsx
│   ├── main.tsx
│   └── index.css
│
├── public/
├── index.html
├── package.json
├── vite.config.ts
├── tsconfig.json
├── tsconfig.node.json
├── tailwind.config.js
├── postcss.config.js
├── .env
├── .env.example
├── .gitignore
├── .eslintrc.json
├── README.md
└── install.bat
```

## Architecture Overview

### Feature-Based Structure
The project uses a feature-based architecture for better organization and scalability:

- **pages/**: Contains all page components (routes)
- **features/**: Redux slices organized by feature (products, cart, auth, admin)
- **components/**: Reusable UI components (Navbar, Footer, ProductCard)
- **services/**: API integration layer (axios client)
- **store/**: Redux store configuration
- **hooks/**: Custom React hooks for Redux
- **types/**: TypeScript type definitions

### State Management
Using Redux Toolkit with 4 main slices:
1. **products**: Product listing and filtering
2. **cart**: Shopping cart management
3. **auth**: User authentication and profile
4. **admin**: Admin dashboard data

### Routing
React Router v6 with the following routes:
- `/` - Home page
- `/products` - Products listing page
- `/products/:id` - Product detail page
- `/cart` - Shopping cart
- `/checkout` - Multi-step checkout
- `/login` - Login page
- `/register` - Registration page
- `/admin` - Admin dashboard (protected)

## Tech Stack

- **Frontend Framework**: React 18
- **Build Tool**: Vite
- **Language**: TypeScript
- **State Management**: Redux Toolkit
- **Routing**: React Router v6
- **Styling**: Tailwind CSS
- **HTTP Client**: Axios
- **Icons**: Lucide React

## Installation & Setup

### Step 1: Prerequisites
Ensure you have Node.js 18+ and npm installed:
```bash
node --version
npm --version
```

### Step 2: Install Dependencies
```bash
npm install
```

### Step 3: Environment Configuration
Create `.env` file based on `.env.example`:
```bash
cp .env.example .env
```

Update the API URL if needed:
```env
VITE_API_URL=http://localhost:3001/api
```

### Step 4: Start Development Server
```bash
npm run dev
```

The app opens automatically at `http://localhost:3000`

## Development Commands

```bash
# Development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview

# Type checking
npm run type-check

# Lint code
npm run lint
```

## Component Usage Examples

### Using Redux in Components
```typescript
import { useAppDispatch, useAppSelector } from '@hooks/index'
import { addToCart } from '@features/cart/cartSlice'

export const MyComponent = () => {
  const dispatch = useAppDispatch()
  const cart = useAppSelector(state => state.cart)
  
  const handleAdd = () => {
    dispatch(addToCart({
      id: 1,
      name: 'Product',
      price: 99.99,
      image: 'url',
      quantity: 1,
    }))
  }
}
```

### Using React Router
```typescript
import { Link, useNavigate } from 'react-router-dom'

export const Component = () => {
  const navigate = useNavigate()
  
  return (
    <div>
      <Link to="/products">Browse Products</Link>
      <button onClick={() => navigate('/')}>Go Home</button>
    </div>
  )
}
```

## API Integration

The project expects a backend API with these endpoints:

### Products
- `GET /api/products` - List all products
- `GET /api/products/:id` - Get product details
- `GET /api/products/search?q=term` - Search products
- `GET /api/products/category/:cat` - Get by category

### Authentication
- `POST /api/auth/login` - User login
- `POST /api/auth/register` - User registration
- `GET /api/auth/me` - Get current user

### Orders
- `GET /api/orders` - Get user's orders
- `POST /api/orders` - Create order
- `GET /api/orders/:id` - Get order details

### Admin
- `GET /api/admin/stats` - Dashboard statistics
- `GET /api/admin/orders` - All orders
- `GET /api/admin/users` - All users
- `GET /api/admin/products` - All products
- `POST/PUT/DELETE /api/admin/products/:id` - Manage products

## Demo Credentials

For testing with mock auth:
- **User**: demo@example.com / any password
- **Admin**: admin@example.com / any password

## Mock Backend Setup (Optional)

For local development without a backend, use JSON Server:

1. Install json-server globally:
```bash
npm install -g json-server
```

2. Create `db.json` in project root with mock data

3. Run:
```bash
json-server --watch db.json --port 3001
```

4. Update `.env`:
```env
VITE_API_URL=http://localhost:3001
```

## Performance Tips

1. **Code Splitting**: Routes are automatically code-split by React Router
2. **Lazy Loading**: Use React.lazy() for heavy components
3. **Image Optimization**: Use responsive images with appropriate sizes
4. **Bundle Analysis**: Use `vite-plugin-visualizer` for bundle analysis

## Deployment

### Build
```bash
npm run build
```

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

### Environment Variables
Set production environment variables in your hosting platform:
- VITE_API_URL (production API URL)

## Customization Guide

### Change Primary Color
Edit `tailwind.config.js`:
```javascript
colors: {
  primary: {
    50: '#faf5ff',
    600: '#9333ea',
    700: '#7e22ce',
  }
}
```

### Add New Feature
1. Create feature folder in `src/features/`
2. Add Redux slice
3. Create components in `src/components/`
4. Add page in `src/pages/`
5. Add route in `App.tsx`

### Add New API Endpoint
Update `src/services/api.ts`:
```typescript
export const myService = {
  getAll: () => apiClient.get('/endpoint'),
  // ... more methods
}
```

## Troubleshooting

### Port 3000 already in use
```bash
# Kill process on port 3000 or use different port
npm run dev -- --port 3001
```

### Node modules issues
```bash
# Clean install
rm -rf node_modules package-lock.json
npm install
```

### Build errors
```bash
# Clear Vite cache
rm -rf node_modules/.vite
npm run build
```

## Project Statistics

- **Total Pages**: 8 (Home, Products, ProductDetail, Cart, Checkout, Login, Register, Admin)
- **Components**: 3 reusable (Navbar, Footer, ProductCard)
- **Redux Slices**: 4 (products, cart, auth, admin)
- **Routes**: 8 main routes + 404 fallback
- **Responsive Breakpoints**: Mobile, Tablet, Desktop
- **Icons**: Lucide React icons throughout

## Next Steps

1. Integrate with real backend API
2. Add payment gateway integration (Stripe, PayPal)
3. Implement email notifications
4. Add product reviews and ratings
5. Implement wishlist feature
6. Add order tracking
7. Implement search optimization (Algolia, Elasticsearch)
8. Add analytics and tracking
9. Implement PWA features
10. Add internationalization (i18n)

## License

MIT License - Free to use for personal and commercial projects

---

Happy coding! 🎉
