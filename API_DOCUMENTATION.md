# StyleHub API Documentation

This file contains all the API services and how to use them.

## 📁 File Structure

```
src/
├── services/
│   ├── authService.js          # Authentication (Login/Register)
│   ├── productService.js       # Product/Clothes API
│   └── cartService.js          # Shopping cart management
├── context/
│   └── AuthContext.jsx         # Global auth state
└── hooks/
    └── useAuth.js              # Hook to use auth context
```

---

## 🔐 Authentication Service

**Location:** `src/services/authService.js`

### Login
```javascript
import authService from '../services/authService'

const handleLogin = async () => {
  try {
    const result = await authService.login('user@example.com', 'password123')
    console.log('Login successful:', result.user)
    // result.token, result.user
  } catch (error) {
    console.log('Error:', error.error)
  }
}
```

### Signup
```javascript
import authService from '../services/authService'

const handleSignup = async () => {
  const formData = {
    email: 'newuser@example.com',
    name: 'John Doe',
    password: 'securepass123',
    confirmPassword: 'securepass123',
    phone: '+1 (555) 123-4567'
  }

  try {
    const result = await authService.signup(formData)
    console.log('Signup successful:', result.user)
  } catch (error) {
    console.log('Error:', error.error)
  }
}
```

### Logout
```javascript
await authService.logout()
```

### Get Current User
```javascript
const { user, token } = authService.getCurrentUser()
console.log('Current user:', user)
```

### Update Profile
```javascript
const result = await authService.updateProfile(userId, {
  name: 'Jane Doe',
  phone: '+1 (555) 987-6543'
})
```

### Change Password
```javascript
await authService.changePassword('user@example.com', 'oldPassword', 'newPassword')
```

---

## 🛍️ Product Service

**Location:** `src/services/productService.js`

### Get All Products
```javascript
import productService from '../services/productService'

const { success, data, error } = await productService.getProducts(12)
// Returns array of products with {id, title, price, image, description, category, rating}
```

### Get Single Product
```javascript
const { success, data } = await productService.getProduct(5)
// Returns single product object
```

### Get Products by Category
```javascript
const { success, data } = await productService.getProductsByCategory('electronics')
// Returns array of products in that category
```

### Get Categories
```javascript
const { success, data } = await productService.getCategories()
// Returns: ['electronics', 'jewelery', 'men\'s clothing', 'women\'s clothing']
```

### Search Products
```javascript
const { success, data } = await productService.searchProducts('shirt')
// Returns array of matching products
```

### Add Product (Admin)
```javascript
const result = await productService.addProduct({
  title: 'New Product',
  price: 29.99,
  description: 'Product description',
  category: 'clothing',
  image: 'https://example.com/image.jpg'
})
```

### Update Product (Admin)
```javascript
const result = await productService.updateProduct(productId, {
  title: 'Updated Title',
  price: 39.99
})
```

### Delete Product (Admin)
```javascript
const result = await productService.deleteProduct(productId)
```

---

## 🛒 Cart Service

**Location:** `src/services/cartService.js`

### Get Cart
```javascript
import cartService from '../services/cartService'

const cart = cartService.getCart()
// Returns array of cart items
// [{ id, title, price, image, quantity }, ...]
```

### Add to Cart
```javascript
const result = await cartService.addToCart({
  id: 1,
  title: 'Product Name',
  price: 29.99,
  image: 'img-url'
})
// Automatically increments quantity if item already in cart
```

### Remove from Cart
```javascript
const result = await cartService.removeFromCart(productId)
```

### Update Quantity
```javascript
const result = await cartService.updateQuantity(productId, 5)
// Set to 0 or negative to remove item
```

### Clear Cart
```javascript
const result = await cartService.clearCart()
```

### Get Cart Total
```javascript
const total = cartService.getCartTotal()
// Returns: number (sum of all items)
```

### Get Cart Item Count
```javascript
const count = cartService.getCartCount()
// Returns: number (total quantity of items)
```

### Place Order
```javascript
const result = await cartService.placeOrder({
  userId: 1,
  shippingAddress: '123 Main St',
  city: 'New York',
  country: 'USA',
  paymentMethod: 'credit_card'
})
// Returns: { order object with id, total, status: 'pending' }
// Automatically clears cart
```

### Get User Orders
```javascript
const orders = cartService.getUserOrders(userId)
// Returns array of all orders for that user
```

---

## 🔄 Using with React Hooks

### Using Auth Hook
**Location:** `src/hooks/useAuth.js`

```javascript
import { useAuth } from '../hooks/useAuth'

function MyComponent() {
  const { user, isAuthenticated, login, signup, logout, error } = useAuth()

  return (
    <div>
      {isAuthenticated ? (
        <p>Welcome, {user.name}!</p>
      ) : (
        <p>Please log in</p>
      )}
    </div>
  )
}
```

---

## 📝 Complete Example: Login/Checkout Flow

```javascript
import { useState } from 'react'
import authService from '../services/authService'
import cartService from '../services/cartService'

export default function CheckoutPage() {
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const handleCheckout = async () => {
    setLoading(true)
    setError('')

    try {
      // 1. Check if user is logged in
      const { user } = authService.getCurrentUser()
      if (!user) {
        setError('Please log in to checkout')
        return
      }

      // 2. Get cart items
      const cart = cartService.getCart()
      if (cart.length === 0) {
        setError('Cart is empty')
        return
      }

      // 3. Get total
      const total = cartService.getCartTotal()
      console.log(`Checkout total: $${total}`)

      // 4. Place order
      const orderResult = await cartService.placeOrder({
        userId: user.id,
        shippingAddress: '123 Main St',
        city: 'New York',
        country: 'USA',
        paymentMethod: 'credit_card'
      })

      console.log('Order placed:', orderResult.order)
      // Cart is automatically cleared

    } catch (err) {
      setError('Checkout failed: ' + err.message)
    } finally {
      setLoading(false)
    }
  }

  return (
    <button onClick={handleCheckout} disabled={loading}>
      {loading ? 'Processing...' : 'Checkout'}
    </button>
  )
}
```

---

## 🔑 Testing Credentials

For testing the login/signup functionality:

```
Email: user@example.com
Password: password123
```

These are built into the mock auth service. Create new accounts anytime!

---

## 🚀 Converting to Real Backend API

To use a real backend API instead of mock:

1. **Update API URL:**
   ```javascript
   const API_BASE_URL = process.env.REACT_APP_API_URL || 'https://your-api.com/api'
   ```

2. **Replace mock setTimeout with actual fetch/axios:**
   ```javascript
   // Instead of setTimeout
   const response = await fetch(`${API_BASE_URL}/auth/login`, {
     method: 'POST',
     headers: { 'Content-Type': 'application/json' },
     body: JSON.stringify({ email, password })
   })
   const data = await response.json()
   ```

3. **Add JWT token to headers:**
   ```javascript
   const token = localStorage.getItem('authToken')
   const headers = {
     'Authorization': `Bearer ${token}`,
     'Content-Type': 'application/json'
   }
   ```

---

## 📱 Data Persistence

- **Authentication**: Stored in `localStorage` with keys `authToken` and `user`
- **Cart**: Stored in `localStorage` with key `stylehub_cart`
- **Orders**: Stored in `localStorage` with key `stylehub_orders`

---

## ⚠️ Important Notes

1. **This is a mock API** - Perfect for development/testing
2. **Passwords are NOT secured** - This is demo only. Use bcrypt on real backend
3. **No real backend** - Replace with your actual API endpoints
4. **localStorage is not secure** - Use HTTP-only cookies in production
5. **Always validate on backend** - Never trust client-side validation alone

---

## 📚 Related Files

- Authentication: `src/pages/Login.jsx`, `src/pages/Signup.jsx`
- Products: `src/pages/Clothes.jsx`, `src/pages/Favorites.jsx`
- Cart: (Create `src/pages/Cart.jsx` to display cart)
- Context: `src/context/AuthContext.jsx`
- Hooks: `src/hooks/useAuth.js`

---

**Happy coding!** 🎉
