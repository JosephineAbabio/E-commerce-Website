import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Heart, ShoppingCart, Star, Check } from 'lucide-react'
import { useAuth } from '../hooks/useAuth'
import cartService from '../services/cartService'

const Clothes = () => {
  const [items, setItems] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [addedToCart, setAddedToCart] = useState({})
  const { isAuthenticated } = useAuth()
  const navigate = useNavigate()

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const response = await fetch('https://fakestoreapi.com/products?limit=12')
        if (!response.ok) throw new Error('Failed to fetch')
        const data = await response.json()
        setItems(data)
      } catch (err) {
        setError(err.message)
      } finally {
        setLoading(false)
      }
    }
    fetchProducts()
  }, [])

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1 },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 },
  }

  const handleAddToCart = (product) => {
    if (!isAuthenticated) {
      navigate('/login', { state: { from: '/clothes' } })
      return
    }
    
    cartService.addToCart(product)
    setAddedToCart(prev => ({ ...prev, [product.id]: true }))
    
    // Reset the button after 2 seconds
    setTimeout(() => {
      setAddedToCart(prev => ({ ...prev, [product.id]: false }))
    }, 2000)
  }

  const handleWishlist = (e) => {
    e.preventDefault()
    if (!isAuthenticated) {
      navigate('/login', { state: { from: '/clothes' } })
      return
    }
    // TODO: Implement wishlist functionality
  }

  if (loading) {
    return (
      <div className="flex justify-center items-center h-64">
        <div className="text-center">
          <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-brand-600"></div>
          <p className="mt-4 text-slate-600">Loading elegant styles...</p>
        </div>
      </div>
    )
  }

  if (error) {
    return (
      <div className="text-center py-12">
        <p className="text-red-600 font-semibold">Error: {error}</p>
      </div>
    )
  }

  return (
    <div className="space-y-8">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="space-y-4"
      >
        <div>
          <h1 className="text-4xl font-bold bg-gradient-to-r from-brand-600 to-accent-600 bg-clip-text text-transparent mb-2">
            Discover Fashion
          </h1>
          <p className="text-slate-600 text-lg">Explore our latest collection of premium clothing and styles</p>
        </div>

        {/* Filter Bar */}
        <div className="flex flex-wrap gap-2 pt-4">
          <button className="px-4 py-2 bg-brand-600 text-white rounded-lg font-semibold hover:bg-brand-700 transition-colors">
            All Items
          </button>
          <button className="px-4 py-2 bg-slate-200 text-slate-900 rounded-lg font-semibold hover:bg-slate-300 transition-colors">
            New Arrivals
          </button>
          <button className="px-4 py-2 bg-slate-200 text-slate-900 rounded-lg font-semibold hover:bg-slate-300 transition-colors">
            Best Sellers
          </button>
          <button className="px-4 py-2 bg-slate-200 text-slate-900 rounded-lg font-semibold hover:bg-slate-300 transition-colors">
            Sale
          </button>
        </div>
      </motion.div>

      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 pb-8"
      >
        {items.map((item) => (
          <motion.div 
            key={item.id} 
            variants={itemVariants} 
            className="card overflow-hidden group hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2"
          >
            {/* Product Image Container */}
            <div className="relative h-60 bg-gradient-to-br from-slate-100 to-slate-200 overflow-hidden">
              <img
                src={item.image}
                alt={item.title}
                className="w-full h-full object-contain p-4 group-hover:scale-125 transition-transform duration-300"
              />
              
              {/* Wishlist Button */}
              <button 
                onClick={handleWishlist}
                className="absolute top-4 right-4 p-2.5 bg-white rounded-full shadow-lg hover:shadow-xl hover:bg-red-50 hover:text-red-600 transition-all duration-200 transform hover:scale-110"
              >
                <Heart size={20} />
              </button>

              {/* Badge */}
              <div className="absolute top-4 left-4 bg-red-500 text-white px-3 py-1 rounded-full text-xs font-bold">
                SALE
              </div>
            </div>

            {/* Product Info */}
            <div className="p-5">
              <div className="flex items-start justify-between gap-2 mb-3">
                <h3 className="font-semibold text-slate-900 line-clamp-2 flex-1 text-base">{item.title}</h3>
                <div className="flex items-center gap-1 text-yellow-500 flex-shrink-0 bg-yellow-50 px-2.5 py-1 rounded-lg">
                  <Star size={16} fill="currentColor" />
                  <span className="text-xs font-bold text-yellow-700">{(Math.random() * 2 + 3).toFixed(1)}</span>
                </div>
              </div>

              <p className="text-xs text-slate-500 line-clamp-2 mb-4">{item.description}</p>

              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-xs text-slate-400 line-through">${(item.price * 1.3).toFixed(2)}</p>
                    <p className="text-2xl font-bold text-brand-600">${item.price.toFixed(2)}</p>
                  </div>
                  <div className="text-right text-xs text-green-600 font-semibold bg-green-50 px-3 py-2 rounded-lg">
                    Save 23%
                  </div>
                </div>

                <div className="pt-2 border-t border-slate-200">
                  <p className="text-xs text-slate-500 mb-3">Free shipping on orders over $50</p>
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => handleAddToCart(item)}
                    className={`w-full flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg font-semibold transition-all duration-200 ${
                      addedToCart[item.id]
                        ? 'bg-green-500 text-white shadow-lg'
                        : 'bg-gradient-to-r from-brand-600 to-brand-700 text-white hover:shadow-lg active:scale-95'
                    }`}
                  >
                    {addedToCart[item.id] ? (
                      <>
                        <Check size={18} />
                        <span>Added to Cart</span>
                      </>
                    ) : (
                      <>
                        <ShoppingCart size={18} />
                        <span>Add to Cart</span>
                      </>
                    )}
                  </motion.button>
                </div>
              </div>
            </div>
          </motion.div>
        ))}
      </motion.div>
    </div>
  )
}

export default Clothes
