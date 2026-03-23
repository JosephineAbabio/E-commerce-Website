# StyleHub - Cart & API Integration Guide

## 🛒 How the Cart Works

### **Cart Data Flow**

```
User clicks "Add to Cart"
    ↓
Check if user is logged in
    ↓
If NO: Redirect to login page
    ↓
If YES: Call cartService.addToCart()
    ↓
Cart item saved to localStorage
    ↓
Cart badge in navbar updates
    ↓
Button shows "Added to Cart" (green)
    ↓
Cart count increases by 1
```

---

## 📦 Cart Service Methods

### **1. Add Item to Cart**

```javascript
// Usage in Clothes.jsx
const handleAddToCart = (product) => {
  if (!isAuthenticated) {
    navigate('/login', { state: { from: '/clothes' } })
    return
  }
  
  cartService.addToCart(product)
  // Item is now in cart!
}
```

**What it does:**
- Adds product to cart array
- If product already exists, increases quantity
- Saves to browser's localStorage
- Works even after page refresh

**Signature:**
```javascript
cartService.addToCart(product)
// product: { id, title, image, price, description }
```

---

### **2. Get Cart Items**

```javascript
// Usage in Cart.jsx
const loadCart = () => {
  const items = cartService.getCart()
  setCartItems(items)
}
```

**Returns:**
```javascript
[
  {
    id: 1,
    title: "Product Name",
    image: "https://...",
    price: 29.99,
    description: "...",
    quantity: 2  // Number of items
  },
  // ... more items
]
```

---

### **3. Update Quantity**

```javascript
// Usage in Cart.jsx
const handleUpdateQuantity = (productId, newQuantity) => {
  cartService.updateQuantity(productId, newQuantity)
  // Quantity updated!
}
```

**How it works:**
- Updates the quantity of an item
- If quantity is 0, item is removed
- Total price updates automatically

---

### **4. Remove from Cart**

```javascript
// Usage in Cart.jsx
const handleRemove = (productId) => {
  cartService.removeFromCart(productId)
  // Item completely removed!
}
```

---

### **5. Get Cart Total**

```javascript
// Usage in Cart.jsx
const total = cartService.getCartTotal()
// Returns: 199.97 (sum of all item totals)
```

**Calculation:**
```javascript
Total = sum of (item.price * item.quantity) for all items
```

---

### **6. Place Order (Checkout)**

```javascript
// Usage in Cart.jsx
const handleCheckout = () => {
  const orderData = {
    userId: user.id,
    items: cartItems,
    total: total,
    shippingAddress: "123 Main St",
    paymentMethod: "credit_card",
    orderDate: new Date().toISOString()
  }
  
  cartService.placeOrder(orderData)
  // Order placed! Cart cleared!
}
```

---

## 🔐 Authentication Flow

### **Login Process**

```
User enters email & password
    ↓
Click "Sign In"
    ↓
authService.login(email, password)
    ↓
Check if user exists in mockUsers
    ↓
If exists: Generate token
    ↓
Save token & user to localStorage
    ↓
Return success → Navigate to home (or original page)
```

### **Code Example:**

```javascript
// In Login.jsx
const handleLogin = async (e) => {
  e.preventDefault()
  const result = await authService.login(email, password)
  
  if (result.success) {
    // User is now logged in
    // Stored in localStorage with token
    navigate('/') // Or redirect to original page
  }
}
```

---

### **Signup Process**

```
User fills signup form
    ↓
Click "Create Account"
    ↓
Validate all fields:
  - Email not already used
  - Passwords match
  - Password >= 8 chars
  - All fields filled
    ↓
If valid: authService.signup(formData)
    ↓
Create new user in mockUsers
    ↓
Auto-login the user
    ↓
Save to localStorage
    ↓
Show success message → Redirect to home
```

---

## 🛡️ How Authentication Guards Work

### **Smart Redirects (What You Experience)**

When you try to add something to cart **without being logged in**:

```javascript
// In Clothes.jsx
const handleAddToCart = (product) => {
  if (!isAuthenticated) {
    // Redirect to login with info about where you came from
    navigate('/login', { state: { from: '/clothes' } })
    return
  }
  // Add to cart...
}
```

After login:

```javascript
// In Login.jsx
const handleLogin = async (e) => {
  e.preventDefault()
  const result = await authService.login(email, password)
  
  if (result.success) {
    // Get the page you were trying to access
    const from = location.state?.from || '/'
    navigate(from) // Send you back to clothes page!
  }
}
```

**User Experience:**
1. On `/clothes` page
2. Click "Add to Cart"
3. Redirected to `/login`
4. See the form
5. Login
6. Automatically sent back to `/clothes`
7. You can now add to cart!

---

## 💾 Storage (localStorage)

### **What Gets Saved**

#### **User Data**
```javascript
{
  user: {
    id: 1,
    name: "User Name",
    email: "user@example.com",
    password: "hashedPassword"
  },
  token: "user_token_12345"
}
```

#### **Cart Data**
```javascript
[
  {
    id: 1,
    title: "Product 1",
    price: 29.99,
    quantity: 2,
    image: "...",
    description: "..."
  },
  {
    id: 2,
    title: "Product 2", 
    price: 49.99,
    quantity: 1,
    image: "...",
    description: "..."
  }
]
```

### **Viewing in Browser**

1. Open site
2. Press `F12` (Developer Tools)
3. Go to "Application" tab
4. Click "Local Storage"
5. Click your site URL
6. View all saved data!

---

## 🔄 Global State (Context)

### **AuthContext - What It Provides**

```javascript
// In any component with useAuth hook:
const { 
  user,              // Current logged-in user
  isAuthenticated,   // Boolean: true if logged in
  loading,           // Boolean: initially fetching user
  error,             // Error message if any
  login,             // Function to login
  signup,            // Function to signup
  logout,            // Function to logout
  updateProfile,     // Function to update user
  changePassword     // Function to change password
} = useAuth()
```

### **Usage Example:**

```javascript
import { useAuth } from '../hooks/useAuth'

const MyComponent = () => {
  const { user, isAuthenticated, logout } = useAuth()
  
  return (
    <div>
      {isAuthenticated ? (
        <div>
          <p>Welcome, {user.name}!</p>
          <button onClick={logout}>Logout</button>
        </div>
      ) : (
        <p>Please login</p>
      )}
    </div>
  )
}
```

---

## 🎯 Real-World Flow: Complete Purchase

### **Step-by-Step**

#### **1. User Browsing**
```
Visit http://localhost:5175/clothes
See products from FakeStore API
```

#### **2. Not Logged In - Try to Add Item**
```
Click "Add to Cart" button
→ Check: isAuthenticated = false
→ Redirect to /login
```

#### **3. User Signs Up**
```
Fill signup form with:
  - Name: John
  - Email: john@example.com
  - Password: Password123
  
Click "Create Account"
→ Create user in localStorage
→ Auto-login
→ Redirect to home
→ User is now authenticated
```

#### **4. Back to Shop - Add Items**
```
Click shop link
Add item 1 → Button: "✓ Added to Cart"
Add item 2 → Cart count badge: 2
Add item 3 → Cart count badge: 3
```

#### **5. View Cart**
```
Click cart icon in navbar
→ Go to /cart
→ See all 3 items with quantities and prices
→ See order summary on right:
   Subtotal: $99.99
   Tax (10%): $10.00
   Shipping: $10.00
   Total: $119.99
```

#### **6. Modify Cart**
```
Increase item 1 quantity by 1
→ Item 1: 2 units
→ Subtotal updates
→ Total updates

Remove item 2
→ Items down to 2
→ Cart count badge: 2
→ Subtotal updates
```

#### **7. Checkout**
```
Click "Proceed to Checkout"
→ Show success confirmation
→ Clear cart
→ Show "Your cart is empty"
→ Next time you add items, starts fresh
```

---

## 📊 API Integration Points

### **1. Product API (FakeStore)**

Located in: `src/services/productService.js`

```javascript
// Fetches from real API
const fetchProducts = async () => {
  const response = await fetch('https://fakestoreapi.com/products?limit=12')
  const data = await response.json()
  return data
}
```

Product structure from API:
```javascript
{
  id: 1,
  title: "Fjallraven - Foldsack No. 1 Backpack",
  price: 109.95,
  description: "Your perfect pack for everyday use...",
  category: "electronics",
  image: "https://fakestoreapi.com/img/81fPKd-2AYL._AC_SL1500_.jpg",
  rating: {
    rate: 3.9,
    count: 120
  }
}
```

---

### **2. Auth API (Mock - localStorage)**

Located in: `src/services/authService.js`

Mock users stored:
```javascript
const mockUsers = {
  'user@example.com': {
    id: 1,
    name: 'Test User',
    email: 'user@example.com',
    password: 'password123'
  }
}
```

When you login:
```javascript
// Check if user exists
// Create token
// Save user + token to localStorage
// Return { success: true, user, token }
```

---

### **3. Cart API (localStorage)**

Located in: `src/services/cartService.js`

All operations use localStorage:
```javascript
localStorage.setItem('cart', JSON.stringify(cartItems))
const items = JSON.parse(localStorage.getItem('cart') || '[]')
```

---

## 🔄 Data Persistence

### **What Survives After Refresh?**

1. ✅ **User Authentication**
   - If you login → refresh page → still logged in
   - Token stored in localStorage

2. ✅ **Cart Items**
   - If you add items → refresh page → items still there
   - Cart stored in localStorage

3. ✅ **User Profile**
   - If you update profile → it persists
   - User data in localStorage

### **What Gets Lost?**

1. ❌ **Page State** (e.g., form inputs)
   - If you start typing in a form → refresh → text gone
   - This is temporary state (not saved anywhere)

2. ❌ **Non-localStorage Data**
   - Data not purposely saved to localStorage is lost

---

## 🚀 How to Extend This

### **Connect to Real Backend API**

To use a real backend instead of mock APIs:

**Step 1:** Update `src/services/authService.js`

```javascript
// BEFORE (Mock)
const login = async (email, password) => {
  // Checks mockUsers
}

// AFTER (Real Backend)
const login = async (email, password) => {
  const response = await fetch('http://your-backend.com/api/auth/login', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email, password })
  })
  const data = await response.json()
  localStorage.setItem('token', data.token)
  localStorage.setItem('user', JSON.stringify(data.user))
  return { success: true, ...data }
}
```

**Step 2:** Update `src/services/cartService.js`

```javascript
// Instead of localStorage, call backend API
const placeOrder = async (orderData) => {
  const response = await fetch('http://your-backend.com/api/orders', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${localStorage.getItem('token')}`
    },
    body: JSON.stringify(orderData)
  })
  return response.json()
}
```

That's it! The rest of the code works the same way!

---

## ✅ Testing Checklist

- [ ] Can browse products without login
- [ ] Login redirects to home
- [ ] Signup creates account and logs in
- [ ] Can add items to cart after login
- [ ] Cart count badge updates
- [ ] Can view cart page
- [ ] Can update quantities in cart
- [ ] Can remove items from cart
- [ ] Can checkout (clears cart)
- [ ] Cart persists after refresh
- [ ] User stays logged in after refresh
- [ ] Smart redirects work (trying to add item without login)

---

**Your store is fully functional!** 🎉
