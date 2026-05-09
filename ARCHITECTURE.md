# Architecture Diagrams

## Project Structure Diagram

```
┌─ ABAYA STORE E-COMMERCE FRONTEND
│
├─ 📁 src/
│  │
│  ├─ 📁 pages/
│  │  ├─ Home.tsx (Landing page with hero section)
│  │  ├─ Products.tsx (Product listing with filters)
│  │  ├─ ProductDetail.tsx (Individual product page)
│  │  ├─ Cart.tsx (Shopping cart)
│  │  ├─ Checkout.tsx (Multi-step checkout)
│  │  ├─ Login.tsx (Authentication)
│  │  ├─ Register.tsx (User registration)
│  │  ├─ Admin.tsx (Admin dashboard)
│  │  └─ index.ts (Exports)
│  │
│  ├─ 📁 features/ (Redux Slices - Feature-Based)
│  │  ├─ 📁 products/
│  │  │  └─ productsSlice.ts
│  │  │     • State: items, selectedProduct, filters
│  │  │     • Actions: setProducts, setFilters, search
│  │  │
│  │  ├─ 📁 cart/
│  │  │  └─ cartSlice.ts
│  │  │     • State: items, total, itemCount
│  │  │     • Actions: add, remove, update, clear
│  │  │
│  │  ├─ 📁 auth/
│  │  │  └─ authSlice.ts
│  │  │     • State: user, isAuthenticated
│  │  │     • Actions: login, logout, register
│  │  │
│  │  └─ 📁 admin/
│  │     └─ adminSlice.ts
│  │        • State: orders, stats
│  │        • Actions: updateStatus, setStats
│  │
│  ├─ 📁 components/
│  │  └─ 📁 common/
│  │     ├─ Navbar.tsx (Navigation header)
│  │     ├─ Footer.tsx (Footer section)
│  │     ├─ ProductCard.tsx (Product preview card)
│  │     └─ index.ts (Exports)
│  │
│  ├─ 📁 store/
│  │  └─ index.ts (Redux store configuration)
│  │     • Combines all slices
│  │     • Sets up Redux Toolkit store
│  │
│  ├─ 📁 services/
│  │  └─ api.ts (API client & endpoints)
│  │     • Axios instance with interceptors
│  │     • productService, authService, etc.
│  │
│  ├─ 📁 hooks/
│  │  └─ index.ts (Custom Redux hooks)
│  │     • useAppDispatch
│  │     • useAppSelector
│  │
│  ├─ 📁 types/
│  │  └─ index.ts (TypeScript interfaces)
│  │     • Product, User, Order, etc.
│  │
│  ├─ App.tsx (Main app with routing)
│  ├─ main.tsx (Entry point)
│  └─ index.css (Global styles + Tailwind)
│
├─ 📁 public/
│
├─ 📋 Config Files
│  ├─ package.json (Dependencies)
│  ├─ vite.config.ts (Vite configuration)
│  ├─ tsconfig.json (TypeScript config)
│  ├─ tailwind.config.js (Tailwind theme)
│  ├─ postcss.config.js (PostCSS config)
│  └─ .eslintrc.json (ESLint config)
│
├─ 🔧 Setup Files
│  ├─ .env (Environment variables)
│  ├─ .env.example (Example env)
│  ├─ .gitignore (Git ignore rules)
│  ├─ install.bat (Windows install script)
│  │
│  ├─ 📖 Documentation
│  ├─ README.md (Main documentation)
│  └─ SETUP_GUIDE.md (Setup instructions)
│
└─ 📄 index.html (HTML template)
```

## Data Flow Diagram

```
┌────────────────────────────────────────────────────────┐
│              REACT COMPONENT TREE                      │
└────────────────────────────────────────────────────────┘
           │
           ├─ App (Root)
           │  ├─ Navbar (Navigation)
           │  ├─ Routes
           │  │  ├─ Home
           │  │  ├─ Products → ProductCard (list)
           │  │  ├─ ProductDetail
           │  │  ├─ Cart
           │  │  ├─ Checkout
           │  │  ├─ Login/Register
           │  │  └─ Admin
           │  └─ Footer
           │
           ▼
┌────────────────────────────────────────────────────────┐
│          REDUX STORE (State Management)               │
├────────────────────────────────────────────────────────┤
│  ┌─────────────┐  ┌─────────────┐  ┌─────────────┐   │
│  │  Products   │  │    Cart     │  │    Auth     │   │
│  │  Slice      │  │   Slice     │  │   Slice     │   │
│  └─────────────┘  └─────────────┘  └─────────────┘   │
│                                                        │
│  ┌─────────────┐                                      │
│  │    Admin    │                                      │
│  │   Slice     │                                      │
│  └─────────────┘                                      │
└────────────────────────────────────────────────────────┘
           │
           ▼
┌────────────────────────────────────────────────────────┐
│           API SERVICE LAYER (Axios)                   │
├────────────────────────────────────────────────────────┤
│  ┌──────────────────────────────────────────────────┐ │
│  │ API Client with Auth Interceptor                 │ │
│  └──────────────────────────────────────────────────┘ │
│                                                        │
│  • productService (GET/SEARCH products)              │
│  • authService (LOGIN/REGISTER)                      │
│  • orderService (CREATE/GET orders)                  │
│  • adminService (MANAGE products/orders)             │
└────────────────────────────────────────────────────────┘
           │
           ▼
┌────────────────────────────────────────────────────────┐
│              BACKEND API (External)                   │
├────────────────────────────────────────────────────────┤
│  http://localhost:3001/api                           │
│                                                        │
│  /products      /auth       /orders      /admin       │
└────────────────────────────────────────────────────────┘
```

## Routing Map

```
ROOT (/)
├── /                          → Home Page
├── /products                  → Products Listing
├── /products/:id              → Product Detail
├── /cart                      → Shopping Cart
├── /checkout                  → Multi-step Checkout
├── /login                     → Login Page
├── /register                  → Registration Page
├── /admin                     → Admin Dashboard (Protected)
│   ├── Dashboard Tab
│   ├── Products Tab
│   ├── Orders Tab
│   └── Users Tab
└── /*                         → 404 Not Found
```

## Redux State Structure

```
ROOT STATE
│
├─ products
│  ├─ items: Product[]
│  ├─ selectedProduct: Product | null
│  ├─ filters: {
│  │  ├─ category: string
│  │  ├─ priceRange: [number, number]
│  │  └─ searchTerm: string
│  ├─ loading: boolean
│  └─ error: string | null
│
├─ cart
│  ├─ items: CartItem[]
│  ├─ total: number
│  └─ itemCount: number
│
├─ auth
│  ├─ user: User | null
│  ├─ isAuthenticated: boolean
│  ├─ loading: boolean
│  └─ error: string | null
│
└─ admin
   ├─ orders: Order[]
   ├─ stats: AdminStats
   ├─ loading: boolean
   └─ error: string | null
```

## Component Hierarchy

```
App
├── Navbar
│   ├── Navigation Links
│   ├── Search Bar
│   ├── Cart Icon (with badge)
│   ├── User Menu (Auth)
│   └── Mobile Menu Toggle
│
├── Routes
│   ├── Home
│   │   ├── Hero Section
│   │   ├── Features Section
│   │   ├── Featured Collections
│   │   └── Newsletter Signup
│   │
│   ├── Products
│   │   ├── Sidebar (Filters)
│   │   │   ├── Search Input
│   │   │   ├── Category Filter
│   │   │   ├── Price Range
│   │   │   └── Reset Button
│   │   └── Products Grid
│   │       └── ProductCard (repeated)
│   │           ├── Image
│   │           ├── Title
│   │           ├── Description
│   │           ├── Rating
│   │           ├── Price
│   │           └── Add to Cart Button
│   │
│   ├── ProductDetail
│   │   ├── Image Gallery
│   │   ├── Product Info
│   │   ├── Quantity Selector
│   │   ├── Add to Cart Button
│   │   └── Product Details Grid
│   │
│   ├── Cart
│   │   ├── Cart Items Table
│   │   │   ├── Product Row
│   │   │   ├── Quantity Controls
│   │   │   ├── Remove Button
│   │   │   └── Total Column
│   │   └── Order Summary
│   │       ├── Subtotal
│   │       ├── Shipping
│   │       ├── Tax
│   │       ├── Total
│   │       └── Checkout Button
│   │
│   ├── Checkout
│   │   ├── Progress Steps
│   │   ├── Shipping Form
│   │   ├── Payment Form
│   │   ├── Review Section
│   │   └── Order Summary (Sidebar)
│   │
│   ├── Login
│   │   ├── Email Input
│   │   ├── Password Input
│   │   ├── Remember Me Checkbox
│   │   ├── Sign In Button
│   │   ├── Forgot Password Link
│   │   └── Register Link
│   │
│   ├── Register
│   │   ├── Name Input
│   │   ├── Email Input
│   │   ├── Password Input
│   │   ├── Confirm Password Input
│   │   ├── Terms Checkbox
│   │   ├── Create Account Button
│   │   └── Login Link
│   │
│   └── Admin (Protected)
│       ├── Tab Navigation
│       ├── Dashboard Tab
│       │   ├── Stats Cards
│       │   └── Recent Orders Table
│       ├── Products Tab
│       │   ├── Add Product Button
│       │   └── Products Table
│       ├── Orders Tab
│       │   └── Orders Table
│       └── Users Tab
│           └── Users Table
│
└── Footer
    ├── Brand Section
    ├── Quick Links
    ├── Customer Service
    ├── Contact Info
    ├── Social Links
    └── Copyright
```

## Authentication Flow

```
START
│
├─ User visits app
│  │
│  └─ Check localStorage for token
│     │
│     ├─ Token exists?
│     │  ├─ YES → Fetch current user → Set auth state
│     │  └─ NO → Redirect to login/homepage
│     │
│     └─ Continue
│
├─ LOGIN PAGE
│  │
│  └─ User enters credentials
│     │
│     └─ POST /api/auth/login
│        │
│        ├─ Success
│        │  ├─ Store token in localStorage
│        │  ├─ Dispatch setUser action
│        │  └─ Redirect to home
│        │
│        └─ Error → Show error message
│
├─ REGISTER PAGE
│  │
│  └─ User fills form
│     │
│     └─ POST /api/auth/register
│        │
│        ├─ Success
│        │  ├─ Auto-login user
│        │  ├─ Store token
│        │  └─ Redirect to home
│        │
│        └─ Error → Show error message
│
├─ PROTECTED ROUTES
│  │
│  └─ Check isAuthenticated && user.role
│     │
│     ├─ Authorized? → Show component
│     └─ Not authorized? → Redirect to login
│
└─ LOGOUT
   │
   └─ User clicks logout
      │
      ├─ DELETE token from localStorage
      ├─ Dispatch logout action
      └─ Redirect to home
```

## Shopping Flow

```
START
│
├─ BROWSE PRODUCTS
│  │
│  └─ Products page
│     ├─ View all products
│     ├─ Filter by category/price
│     ├─ Search for products
│     └─ Click on product
│
├─ VIEW PRODUCT DETAIL
│  │
│  └─ Product detail page
│     ├─ View full details
│     ├─ See images
│     ├─ Read reviews
│     └─ Select quantity
│
├─ ADD TO CART
│  │
│  └─ Click "Add to Cart"
│     │
│     └─ Dispatch addToCart action
│        │
│        ├─ Update Redux state
│        └─ Show notification
│
├─ VIEW CART
│  │
│  └─ Cart page
│     ├─ Review items
│     ├─ Update quantities
│     ├─ Remove items
│     └─ See total
│
├─ CHECKOUT
│  │
│  └─ Checkout page (3 steps)
│     │
│     ├─ Step 1: Shipping Address
│     │  └─ Enter delivery address
│     │
│     ├─ Step 2: Payment Method
│     │  └─ Enter card details
│     │
│     ├─ Step 3: Review & Confirm
│     │  ├─ Review all details
│     │  └─ Confirm order
│     │
│     └─ POST /api/orders
│        │
│        ├─ Success
│        │  ├─ Show success message
│        │  ├─ Clear cart
│        │  └─ Redirect to order confirmation
│        │
│        └─ Error → Show error message
│
└─ ORDER CONFIRMATION
   │
   └─ Success page
      ├─ Show order number
      ├─ Show delivery info
      └─ Continue shopping button
```

## File Dependencies

```
App.tsx (Root)
├── Navbar.tsx
│   └── Auth state (Redux)
│
├── Routes
│   ├── Home.tsx
│   │   └── (No major dependencies)
│   │
│   ├── Products.tsx
│   │   ├── ProductCard.tsx
│   │   └── Products state (Redux)
│   │
│   ├── ProductDetail.tsx
│   │   ├── useParams (Router)
│   │   ├── Products state (Redux)
│   │   └── addToCart action (Redux)
│   │
│   ├── Cart.tsx
│   │   ├── Cart state (Redux)
│   │   └── Cart actions (Redux)
│   │
│   ├── Checkout.tsx
│   │   ├── Cart state (Redux)
│   │   └── orderService (API)
│   │
│   ├── Login.tsx
│   │   ├── useNavigate (Router)
│   │   ├── authService (API)
│   │   └── setUser action (Redux)
│   │
│   ├── Register.tsx
│   │   ├── useNavigate (Router)
│   │   ├── authService (API)
│   │   └── setUser action (Redux)
│   │
│   └── Admin.tsx
│       ├── Auth state (Redux) - Protected
│       └── adminService (API)
│
├── Footer.tsx
│   └── (No major dependencies)
│
└── store/index.ts
    ├── productsSlice
    ├── cartSlice
    ├── authSlice
    └── adminSlice
```

---

This architecture ensures:
✓ Scalability - Easy to add new features
✓ Maintainability - Clear separation of concerns
✓ Reusability - Components and services can be reused
✓ Testability - Each piece can be tested independently
✓ Performance - Optimized routing and code splitting
