# 🎯 Quick Reference Card

## 🌍 Website URL
```
http://localhost:5173
```

## 🔑 Test Credentials
```
Email: user@example.com
Password: password123
```

---

## 📁 Key Files Location

| File | Purpose |
|------|---------|
| `src/services/authService.js` | Login, Signup, Logout |
| `src/services/productService.js` | Get Products, Search |
| `src/services/cartService.js` | Add/Remove items, Checkout |
| `src/context/AuthContext.jsx` | Global Auth State |
| `src/hooks/useAuth.js` | Use Auth in Components |
| `src/pages/Login.jsx` | Login Form (WORKING ✅) |
| `src/pages/Signup.jsx` | Signup Form (WORKING ✅) |

---

## 🚀 Commands

```bash
# Start dev server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

---

## 🔐 How to Use Authentication

### In a Component:
```javascript
import { useAuth } from '../hooks/useAuth'

export default function MyComponent() {
  const { user, isAuthenticated, login, logout } = useAuth()
  
  if (!isAuthenticated) return <p>Not logged in</p>
  return <p>Welcome, {user.name}!</p>
}
```

### Manual Login:
```javascript
import authService from '../services/authService'

const result = await authService.login('user@example.com', 'password123')
console.log(result.user) // User object
```

---

## 🛍️ How to Use Products

```javascript
import productService from '../services/productService'

// Get all products
const { data } = await productService.getProducts(12)

// Get single product
const { data } = await productService.getProduct(5)

// Search products
const { data } = await productService.searchProducts('shirt')
```

---

## 🛒 How to Use Cart

```javascript
import cartService from '../services/cartService'

// Get cart
const cart = cartService.getCart()

// Add to cart
await cartService.addToCart({
  id: 1,
  title: 'Product',
  price: 29.99,
  image: 'url'
})

// Get total
const total = cartService.getCartTotal()

// Checkout
await cartService.placeOrder({
  userId: 1,
  shippingAddress: '123 Main St',
  city: 'NYC',
  country: 'USA'
})
```

---

## 🎨 Color Theme

| Element | Color |
|---------|-------|
| Primary Button | #3b5bef (Blue) |
| Accent | #f97316 (Orange) |
| Background | #f1f5f9 (Slate) |
| Text | #1e293b (Dark) |

---

## 📱 Responsive Breakpoints

| Device | Size |
|--------|------|
| Mobile | < 640px |
| Tablet | 640px - 1024px |
| Desktop | > 1024px |

---

## ✅ Features Checklist

- [x] Sidebar Navigation (Fixed & Animated)
- [x] Top Navbar with Logo
- [x] Login Form (Functional)
- [x] Signup Form (Functional)
- [x] Product Listing
- [x] Shopping Cart
- [x] Favorites/Wishlist
- [x] User Settings
- [x] Authentication System
- [x] API Services (Auth, Products, Cart)

---

## 🔗 Important Paths

```
src/
├── services/         ← All API logic here
├── context/          ← Global state here
├── hooks/            ← Custom hooks here
├── pages/            ← Page components here
├── components/       ← Reusable components here
└── index.css         ← Styles here
```

---

## 🌐 Data Storage

All data saved in browser:
- Login token: `localStorage.getItem('authToken')`
- User info: `localStorage.getItem('user')`
- Cart items: `localStorage.getItem('stylehub_cart')`
- Orders: `localStorage.getItem('stylehub_orders')`

Clear all: `localStorage.clear()`

---

## 🐛 Troubleshooting

| Problem | Solution |
|---------|----------|
| Sidebar not showing on desktop | ✅ Fixed - Check desktop view |
| Login not working | ✅ Fixed - Try email: user@example.com |
| Products not loading | Check internet/FakeStore API |
| Cart not working | Check localStorage has space |

---

## 📚 Documentation

- **README.md** - Project overview
- **API_DOCUMENTATION.md** - Complete API reference
- **SETUP_GUIDE.md** - Detailed setup instructions
- **FILE_INVENTORY.md** - All files created

---

## 🎓 Learn More

1. **React Router**: https://reactrouter.com
2. **Tailwind CSS**: https://tailwindcss.com
3. **Framer Motion**: https://www.framer.com/motion
4. **Lucide Icons**: https://lucide.dev

---

**Happy Coding!** 💻🚀
