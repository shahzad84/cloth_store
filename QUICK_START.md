# 🚀 QUICK START GUIDE

## 5-Minute Setup

### Step 1: Install Dependencies (2 min)
```bash
npm install
```

> If npm is not recognized, the Node.js PATH may need to be refreshed after installation.
> Use the provided `install.bat` script or manually add Node.js to your system PATH.

### Step 2: Configure Environment (1 min)
```bash
# Copy example env file
copy .env.example .env
```

### Step 3: Start Dev Server (30 sec)
```bash
npm run dev
```

The app opens automatically at: **http://localhost:3000**

---

## 📋 What You Get

### 8 Pre-built Pages
- ✅ Home (Landing page)
- ✅ Products (With filters & search)
- ✅ Product Detail (Full page)
- ✅ Shopping Cart
- ✅ Multi-step Checkout
- ✅ Login Page
- ✅ Registration Page
- ✅ Admin Dashboard (Protected)

### Demo Credentials
```
👤 Customer Account:
   Email: demo@example.com
   Password: any password

👮 Admin Account:
   Email: admin@example.com
   Password: any password
```

### Key Features
- ✅ Product filtering & search
- ✅ Shopping cart management
- ✅ Multi-step checkout
- ✅ User authentication
- ✅ Admin dashboard
- ✅ Responsive design (mobile/tablet/desktop)
- ✅ Redux state management
- ✅ TypeScript support

---

## 🛠️ Available Commands

```bash
# Development
npm run dev          # Start dev server on port 3000

# Production
npm run build        # Build for production
npm run preview      # Preview production build

# Code Quality
npm run type-check   # TypeScript checking
npm run lint         # ESLint code linting
```

---

## 📁 Project Structure

```
src/
├── pages/          # 8 page components (Home, Products, etc.)
├── features/       # Redux slices (products, cart, auth, admin)
├── components/     # Reusable components (Navbar, Footer, etc.)
├── store/          # Redux store configuration
├── services/       # API client and endpoints
├── hooks/          # Custom React hooks
├── types/          # TypeScript type definitions
├── App.tsx         # Main app with routing
├── main.tsx        # Entry point
└── index.css       # Global styles
```

---

## 🔗 Navigation

| Route | Page |
|-------|------|
| `/` | Home |
| `/products` | Products Listing |
| `/products/:id` | Product Detail |
| `/cart` | Shopping Cart |
| `/checkout` | Checkout |
| `/login` | Login |
| `/register` | Register |
| `/admin` | Admin Dashboard |

---

## 🎨 Customization Quick Tips

### Change Brand Color
Edit `tailwind.config.js`:
```javascript
colors: {
  primary: {
    600: '#YOUR_COLOR_HEX',
    700: '#DARKER_SHADE',
  }
}
```

### Add New Page
1. Create page in `src/pages/MyPage.tsx`
2. Add route in `src/App.tsx`
3. Done!

### Connect to Backend API
Update `.env`:
```env
VITE_API_URL=https://your-api.com/api
```

---

## 📱 Responsive Design

- ✅ **Mobile** (< 640px) - Full responsive
- ✅ **Tablet** (640px - 1024px) - Optimized layout
- ✅ **Desktop** (> 1024px) - Full featured

---

## 🔐 Authentication Flow

```
1. User visits app
   ↓
2. Choose: Login or Register
   ↓
3. Submit credentials
   ↓
4. Token stored in localStorage
   ↓
5. Logged-in state activated
   ↓
6. Access protected routes (e.g., /admin)
```

---

## 🛒 Shopping Flow

```
1. Browse products → /products
   ↓
2. View details → /products/:id
   ↓
3. Add to cart (Redux)
   ↓
4. View cart → /cart
   ↓
5. Proceed to checkout → /checkout
   ↓
6. Fill shipping & payment info
   ↓
7. Review and place order
   ↓
8. Success confirmation
```

---

## 📚 Documentation

- **README.md** - Full documentation (1200+ lines)
- **SETUP_GUIDE.md** - Detailed setup guide
- **ARCHITECTURE.md** - Architecture & diagrams
- **PROJECT_SUMMARY.md** - Project statistics

---

## 🐛 Troubleshooting

### "npm is not recognized"
Node.js PATH needs refresh. Options:
1. Use provided `install.bat` script
2. Restart your terminal/VS Code
3. Manually add Node.js to system PATH

### Port 3000 already in use
```bash
npm run dev -- --port 3001
```

### Clear cache
```bash
rm -rf node_modules
npm install
```

---

## 🚀 Next Steps

### Immediate (Week 1)
1. ✅ Explore the project structure
2. ✅ Test all pages with demo credentials
3. ✅ Understand Redux state management
4. ✅ Review Tailwind CSS styling

### Soon (Week 2)
1. ✅ Connect to real backend API
2. ✅ Replace mock data with API calls
3. ✅ Implement payment gateway
4. ✅ Add email notifications

### Later (Week 3+)
1. ✅ Add product reviews
2. ✅ Implement wishlist
3. ✅ Add order tracking
4. ✅ Optimize performance
5. ✅ Deploy to production

---

## 💡 Tips & Tricks

### Hot Reload
Changes auto-reload in browser during development!

### Redux DevTools
The Redux store is ready for Redux DevTools extension.

### TypeScript
Hover over any component to see type hints!

### Tailwind
Utility classes work instantly - no need to refresh!

---

## 🔗 Useful Resources

- [React Docs](https://react.dev)
- [Vite Docs](https://vitejs.dev)
- [Redux Toolkit](https://redux-toolkit.js.org)
- [React Router](https://reactrouter.com)
- [Tailwind CSS](https://tailwindcss.com)
- [Lucide Icons](https://lucide.dev)

---

## 📞 Support

For issues:
1. Check SETUP_GUIDE.md troubleshooting section
2. Review ARCHITECTURE.md for design patterns
3. Check console for error messages
4. Verify .env configuration

---

## ✨ You're All Set!

The project is ready for:
- ✅ Development
- ✅ Testing
- ✅ Backend integration
- ✅ Deployment

**Happy coding! 🎉**

---

### Version Info
- React: 18.3.1
- Vite: 5.4.8
- Redux Toolkit: 2.0.1
- React Router: 6.26.2
- Tailwind CSS: 3.4.9
- TypeScript: 5.6.3
