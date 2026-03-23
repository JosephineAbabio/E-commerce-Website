import { useEffect, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Trash2, Plus, Minus, ShoppingBag, ArrowLeft } from 'lucide-react'
import { useAuth } from '../hooks/useAuth'
import cartService from '../services/cartService'

const Cart = () => {
  const [cartItems, setCartItems] = useState([])
  const [loading, setLoading] = useState(true)
  const { user, isAuthenticated } = useAuth()
  const navigate = useNavigate()

  useEffect(() => {
    loadCart()
  }, [])

  const loadCart = () => {
    const items = cartService.getCart()
    setCartItems(items)
    setLoading(false)
  }

  const handleUpdateQuantity = (productId, newQuantity) => {
    if (newQuantity < 1) return
    cartService.updateQuantity(productId, newQuantity)
    loadCart()
  }

  const handleRemove = (productId) => {
    cartService.removeFromCart(productId)
    loadCart()
  }

  const handleCheckout = () => {
    if (!isAuthenticated) {
      navigate('/login', { state: { from: '/cart' } })
      return
    }

    const orderData = {
      userId: user.id,
      items: cartItems,
      total: total,
      shippingAddress: '123 Main St, City, Country',
      paymentMethod: 'credit_card',
      orderDate: new Date().toISOString(),
    }

    cartService.placeOrder(orderData)
    setCartItems([])
  }

  const total = cartService.getCartTotal()
  const subtotal = cartItems.reduce((sum, item) => sum + (item.price * item.quantity), 0)
  const tax = subtotal * 0.1
  const shipping = subtotal > 100 ? 0 : 10

  if (loading) {
    return (
      <div className="flex justify-center items-center h-64">
        <div className="text-center">
          <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-brand-600"></div>
          <p className="mt-4 text-slate-600">Loading cart...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="space-y-8">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex items-center gap-3"
      >
        <ShoppingBag size={32} className="text-brand-600" />
        <div>
          <h1 className="text-4xl font-bold text-slate-900">Shopping Cart</h1>
          <p className="text-slate-600">{cartItems.length} item{cartItems.length !== 1 ? 's' : ''} in cart</p>
        </div>
      </motion.div>

      {cartItems.length === 0 ? (
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="text-center py-16 bg-gradient-to-br from-slate-50 to-slate-100 rounded-xl border-2 border-dashed border-slate-300"
        >
          <ShoppingBag size={64} className="mx-auto text-slate-300 mb-4" />
          <h2 className="text-2xl font-bold text-slate-900 mb-2">Your cart is empty</h2>
          <p className="text-slate-600 mb-6">Looks like you haven't added any items yet</p>
          <Link
            to="/clothes"
            className="inline-flex items-center gap-2 btn-primary"
          >
            <ShoppingBag size={18} />
            Continue Shopping
          </Link>
        </motion.div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Cart Items */}
          <div className="lg:col-span-2 space-y-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ staggerChildren: 0.1 }}
              className="space-y-4"
            >
              {cartItems.map((item, index) => (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className="flex gap-4 p-4 bg-white rounded-xl border border-slate-200 hover:border-brand-300 hover:shadow-md transition-all"
                >
                  {/* Product Image */}
                  <div className="w-24 h-24 flex-shrink-0 bg-slate-100 rounded-lg overflow-hidden">
                    <img
                      src={item.image}
                      alt={item.title}
                      className="w-full h-full object-contain p-2"
                    />
                  </div>

                  {/* Product Info */}
                  <div className="flex-1 flex flex-col justify-between">
                    <div>
                      <h3 className="font-semibold text-slate-900 line-clamp-2">{item.title}</h3>
                      <p className="text-sm text-slate-500 mt-1">Product ID: {item.id}</p>
                    </div>
                    <p className="font-bold text-brand-600">${item.price.toFixed(2)}</p>
                  </div>

                  {/* Quantity Controls */}
                  <div className="flex items-center gap-2 px-3 py-2 bg-slate-100 rounded-lg h-fit">
                    <button
                      onClick={() => handleUpdateQuantity(item.id, item.quantity - 1)}
                      className="p-1 hover:bg-slate-200 rounded transition-colors"
                      disabled={item.quantity === 1}
                    >
                      <Minus size={16} className="text-slate-700" />
                    </button>
                    <span className="w-8 text-center font-semibold text-slate-900">{item.quantity}</span>
                    <button
                      onClick={() => handleUpdateQuantity(item.id, item.quantity + 1)}
                      className="p-1 hover:bg-slate-200 rounded transition-colors"
                    >
                      <Plus size={16} className="text-slate-700" />
                    </button>
                  </div>

                  {/* Price */}
                  <div className="text-right">
                    <p className="text-sm text-slate-500 mb-2">Total</p>
                    <p className="text-xl font-bold text-slate-900">
                      ${(item.price * item.quantity).toFixed(2)}
                    </p>
                  </div>

                  {/* Remove Button */}
                  <button
                    onClick={() => handleRemove(item.id)}
                    className="p-2 hover:bg-red-50 rounded-lg transition-colors text-red-500 hover:text-red-600 self-start"
                  >
                    <Trash2 size={20} />
                  </button>
                </motion.div>
              ))}
            </motion.div>

            {/* Continue Shopping */}
            <Link
              to="/clothes"
              className="inline-flex items-center gap-2 text-brand-600 hover:text-brand-700 font-semibold mt-4"
            >
              <ArrowLeft size={18} />
              Continue Shopping
            </Link>
          </div>

          {/* Order Summary */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="lg:col-span-1"
          >
            <div className="bg-gradient-to-br from-slate-900 to-slate-800 text-white rounded-xl p-6 sticky top-24 space-y-6">
              <h2 className="text-xl font-bold">Order Summary</h2>

              <div className="space-y-3 border-b border-slate-700 pb-4">
                <div className="flex justify-between text-slate-300">
                  <span>Subtotal</span>
                  <span>${subtotal.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-slate-300">
                  <span>Tax (10%)</span>
                  <span>${tax.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-slate-300">
                  <span>Shipping</span>
                  <span className={shipping === 0 ? 'text-green-400 font-semibold' : ''}>
                    {shipping === 0 ? 'FREE' : `$${shipping.toFixed(2)}`}
                  </span>
                </div>
              </div>

              <div className="flex justify-between text-xl font-bold">
                <span>Total</span>
                <span className="text-accent-400">${(subtotal + tax + shipping).toFixed(2)}</span>
              </div>

              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={handleCheckout}
                className="w-full bg-gradient-to-r from-brand-500 to-accent-500 hover:from-brand-600 hover:to-accent-600 text-white font-bold py-3 rounded-lg transition-all shadow-lg"
              >
                {isAuthenticated ? 'Proceed to Checkout' : 'Login to Checkout'}
              </motion.button>

              {!isAuthenticated && (
                <p className="text-sm text-slate-300 text-center">
                  Please log in to complete your purchase
                </p>
              )}

              <div className="bg-white bg-opacity-10 rounded-lg p-4">
                <p className="text-sm text-slate-300 text-center">
                  ✓ Free shipping on orders over $100
                  <br />
                  ✓ Secure checkout
                  <br />
                  ✓ 30-day returns
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </div>
  )
}

export default Cart
