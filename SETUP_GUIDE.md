# StyleHub - Complete Setup & Guide

## ✅ What's Ready Now

### Features Implemented:
- ✅ **Sidebar Navigation** - Now showing on desktop, animated on mobile
- ✅ **Authentication System** - Full login/signup functionality
- ✅ **API Services** - Authentication, Products, Cart management
- ✅ **State Management** - AuthContext for global auth state
- ✅ **Forms** - Fully functional login and signup forms
- ✅ **Product Listing** - Fetches from FakeStore API
- ✅ **Cart System** - Add/remove items, checkout ready
- ✅ **Professional Design** - Beautiful gradients and animations

---

## 🚀 Quick Start

### 1. Start the Development Server
```bash
cd "C:\Users\Jossy\Documents\E-commerce website"
npm run dev
```

Server runs on: **http://localhost:5173**

### 2. Test Login
```
Email: user@example.com
Password: password123
```

### 3. Test Signup
- Click "Sign Up" button
- Fill in all fields with any data
- Account will be created immediately

---

## 📚 API Services

All API services are in `src/services/`:

### Authentication Service (`authService.js`)
```javascript
// Login
await authService.login('email@example.com', 'password')

// Signup
await authService.signup({
  email: 'new@example.com',
  name: 'John Doe',
  password: 'password123',
  confirmPassword: 'password123',
  phone: '+1 555-1234'
})

// Logout
await authService.logout()

// Get current user
const { user, token } = authService.getCurrentUser()
```

### Product Service (`productService.js`)
```javascript
// Get all products
const { data } = await productService.getProducts(12)

// Get single product
const { data } = await productService.getProduct(productId)

// Search products
const { data } = await productService.searchProducts('shirt')

// Get categories
const { data } = await productService.getCategories()
```

### Cart Service (`cartService.js`)
```javascript
// Get cart
const cart = cartService.getCart()

// Add to cart
await cartService.addToCart(productData)

// Remove from cart
await cartService.removeFromCart(productId)

// Get total
const total = cartService.getCartTotal()

// Place order
await cartService.placeOrder(orderData)
```

---

## 🎨 Component Structure

```
src/
├── components/
│   └── Layout.jsx                  # Main layout with sidebar + footer
├── pages/
│   ├── Home.jsx                    # Hero section
│   ├── Clothes.jsx                 # Product grid
│   ├── Favorites.jsx               # Wishlist
│   ├── Settings.jsx                # User settings
│   ├── Login.jsx                   # Login form (NOW WORKING ✅)
│   └── Signup.jsx                  # Signup form (NOW WORKING ✅)
├── services/
│   ├── authService.js              # Auth API ✅
│   ├── productService.js           # Products API ✅
│   └── cartService.js              # Cart API ✅
├── context/
│   └── AuthContext.jsx             # Auth provider ✅
├── hooks/
│   └── useAuth.js                  # Auth hook ✅
├── App.jsx                         # Routes + auth provider ✅
├── main.jsx                        # Entry point
└── index.css                       # Tailwind styles
```

---

## 🔧 Files You Have Now

### Service Files (Ready to Use):
- `src/services/authService.js` - Complete auth logic ✅
- `src/services/productService.js` - Product fetching ✅
- `src/services/cartService.js` - Cart management ✅

### Context & Hooks:
- `src/context/AuthContext.jsx` - Global auth state ✅
- `src/hooks/useAuth.js` - Hook to use auth ✅

### Updated Pages:
- `src/pages/Login.jsx` - Fully functional ✅
- `src/pages/Signup.jsx` - Fully functional ✅
- `src/components/Layout.jsx` - Fixed sidebar ✅

---

## 📝 How to Use Services in Your Components

### Example 1: Using Auth in a Component
```javascript
import { useAuth } from '../hooks/useAuth'

export default function MyComponent() {
  const { user, isAuthenticated, logout } = useAuth()

  if (!isAuthenticated) {
    return <p>Please log in</p>
  }

  return <p>Welcome, {user.name}!</p>
}
```

### Example 2: Adding Product to Cart
```javascript
import cartService from '../services/cartService'

const handleAddToCart = async (product) => {
  const result = await cartService.addToCart(product)
  console.log(result.message) // "Item added to cart"
}
```

### Example 3: Placing an Order
```javascript
import cartService from '../services/cartService'

const handleCheckout = async () => {
  const order = await cartService.placeOrder({
    userId: user.id,
    shippingAddress: address,
    city: city,
    country: country,
    paymentMethod: 'credit_card'
  })
  console.log('Order ID:', order.id)
}
```

---

## 🔐 Authentication Flow

### Login Flow:
1. User clicks "Login"
2. Form validates email/password
3. `authService.login()` is called
4. User data + token stored in localStorage
5. AuthContext updates globally
6. Redirect to home page
7. User stays logged in on refresh

### Signup Flow:
1. User clicks "Sign Up"
2. Form validates all fields
3. `authService.signup()` is called
4. New account created
5. User automatically logged in
6. Redirect to home page
7. Success message shown

---

## 📦 What's Using What

### Layout Component Uses:
- React Router (Link, NavLink, Outlet)
- Lucide React icons
- Framer Motion animations
- Tailwind CSS

### Login Page Uses:
- `authService.login()`
- Form validation
- Error handling
- Loading states

### Signup Page Uses:
- `authService.signup()`
- Form state management
- Password confirmation
- Terms agreement

### Clothes Page Uses:
- `productService.getProducts()`
- Real FakeStore API data
- Shopping cart buttons
- Product cards with animations

---

## 🌐 API Endpoints (Currently Mocked)

When you're ready to add a real backend, replace these endpoints:

```javascript
// Authentication
POST   /api/auth/login          - User login
POST   /api/auth/signup         - User registration
POST   /api/auth/logout         - User logout
GET    /api/auth/profile        - Get user profile
PATCH  /api/auth/profile        - Update profile

// Products
GET    /api/products            - List all products
GET    /api/products/:id        - Get product details
GET    /api/products/search     - Search products
GET    /api/categories          - Get product categories

// Cart
GET    /api/cart                - Get user cart
POST   /api/cart/items          - Add to cart
DELETE /api/cart/items/:id      - Remove from cart
POST   /api/orders              - Place order
GET    /api/orders              - Get user orders
```

---

## 🎯 Next Steps

### 1. **Test Current Features**
   - Try login with: user@example.com / password123
   - Try creating a new account
   - Add products to cart
   - Click through all pages

### 2. **Add Real Backend** (When Ready)
   - Replace API URLs in service files
   - Update authentication headers
   - Connect to your database

### 3. **Add More Features**
   - Create Cart page component
   - Add payment integration (Stripe)
   - Add user profile editing
   - Add product reviews
   - Add favorites/wishlist
   - Add search functionality

### 4. **Improve Security**
   - Use HTTP-only cookies for tokens
   - Add CSRF protection
   - Validate on backend
   - Use HTTPS in production

---

## 🐛 Troubleshooting

### Sidebar Not Showing on Desktop?
✅ **Fixed!** - The sidebar now:
- Shows always on desktop (lg screens)
- Animates on mobile (hidden by default)

### Login/Signup Not Working?
✅ **Fixed!** - Forms now:
- Validate input properly
- Show error messages
- Handle loading states
- Redirect on success

### Products Not Loading?
- Check if FakeStore API is accessible
- Network tab shows API calls
- Alternative: Add products manually

---

## 📱 Responsive Design

- **Mobile** (<640px): Sidebar hidden, hamburger menu
- **Tablet** (640px-1024px): Sidebar narrow, responsive grid
- **Desktop** (>1024px): Sidebar always visible, full layout

---

## 🎨 Customization

Change colors in `tailwind.config.js`:
```javascript
colors: {
  brand: {
    600: '#3b5bef',  // Change this to your color
  },
  accent: {
    500: '#f97316',  // Change this too
  }
}
```

---

## 💾 Data Storage

All data stored in browser localStorage:
```javascript
localStorage.getItem('authToken')        // Auth token
localStorage.getItem('user')             // User profile
localStorage.getItem('stylehub_cart')    // Shopping cart
localStorage.getItem('stylehub_orders')  // Orders history
```

Clear everything:
```javascript
localStorage.clear()
```

---

## 🚨 Important Reminders

1. **This is a mock API** - Don't store real sensitive data
2. **For production** - Connect to a real backend with:
   - Proper authentication (OAuth, JWT)
   - Database (MongoDB, PostgreSQL)
   - Payment processing
   - HTTPS encryption
3. **localStorage is NOT SECURE** - Use HTTP-only cookies in production
4. **Passwords shown in demo** - NEVER do this in real app

---

## 📞 Support

For questions about:
- **Services**: Check `API_DOCUMENTATION.md`
- **Components**: Check individual file comments
- **Styling**: Check `src/index.css` and `tailwind.config.js`
- **Routing**: Check `src/App.jsx`

---

**Everything is ready to use! Start testing now!** 🎉
