// Cart Service - Manages shopping cart operations
const CART_STORAGE_KEY = 'stylehub_cart'

const cartService = {
  // Get cart from localStorage
  getCart: () => {
    try {
      const cart = localStorage.getItem(CART_STORAGE_KEY)
      return cart ? JSON.parse(cart) : []
    } catch (error) {
      console.error('Error getting cart:', error)
      return []
    }
  },

  // Add item to cart
  addToCart: (product) => {
    return new Promise((resolve) => {
      setTimeout(() => {
        const cart = cartService.getCart()
        const existingItem = cart.find(item => item.id === product.id)

        if (existingItem) {
          existingItem.quantity += 1
        } else {
          cart.push({
            id: product.id,
            title: product.title,
            price: product.price,
            image: product.image,
            quantity: 1
          })
        }

        localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart))
        resolve({ success: true, cart, message: 'Item added to cart' })
      }, 300)
    })
  },

  // Remove item from cart
  removeFromCart: (productId) => {
    return new Promise((resolve) => {
      setTimeout(() => {
        const cart = cartService.getCart()
        const filteredCart = cart.filter(item => item.id !== productId)
        localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(filteredCart))
        resolve({ success: true, cart: filteredCart, message: 'Item removed from cart' })
      }, 300)
    })
  },

  // Update quantity
  updateQuantity: (productId, quantity) => {
    return new Promise((resolve) => {
      setTimeout(() => {
        const cart = cartService.getCart()
        const item = cart.find(item => item.id === productId)

        if (item) {
          if (quantity <= 0) {
            cartService.removeFromCart(productId).then(resolve)
          } else {
            item.quantity = quantity
            localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart))
            resolve({ success: true, cart, message: 'Quantity updated' })
          }
        }
      }, 300)
    })
  },

  // Clear cart
  clearCart: () => {
    return new Promise((resolve) => {
      setTimeout(() => {
        localStorage.removeItem(CART_STORAGE_KEY)
        resolve({ success: true, message: 'Cart cleared' })
      }, 300)
    })
  },

  // Get cart total
  getCartTotal: () => {
    const cart = cartService.getCart()
    return cart.reduce((total, item) => total + item.price * item.quantity, 0)
  },

  // Get cart item count
  getCartCount: () => {
    const cart = cartService.getCart()
    return cart.reduce((count, item) => count + item.quantity, 0)
  },

  // Place order
  placeOrder: (orderData) => {
    return new Promise((resolve) => {
      setTimeout(() => {
        const order = {
          id: Math.floor(Math.random() * 100000),
          ...orderData,
          items: cartService.getCart(),
          total: cartService.getCartTotal(),
          status: 'pending',
          createdAt: new Date().toISOString()
        }

        // Save order to localStorage
        const orders = JSON.parse(localStorage.getItem('stylehub_orders') || '[]')
        orders.push(order)
        localStorage.setItem('stylehub_orders', JSON.stringify(orders))

        // Clear cart
        localStorage.removeItem(CART_STORAGE_KEY)

        resolve({ success: true, order, message: 'Order placed successfully' })
      }, 800)
    })
  },

  // Get user orders
  getUserOrders: (userId) => {
    try {
      const orders = JSON.parse(localStorage.getItem('stylehub_orders') || '[]')
      return orders.filter(order => order.userId === userId)
    } catch (error) {
      return []
    }
  }
}

export default cartService
