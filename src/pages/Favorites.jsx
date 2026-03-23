import { motion } from 'framer-motion'
import { Heart, ShoppingCart } from 'lucide-react'

const Favorites = () => {
  const favorites = [
    { id: 1, title: 'Premium Cotton T-Shirt', price: '$49.99', image: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=400&h=400&fit=crop' },
    { id: 2, title: 'Classic Denim Jeans', price: '$89.99', image: 'https://images.unsplash.com/photo-1542272604-787c62d465d1?w=400&h=400&fit=crop' },
  ]

  return (
    <div>
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-8"
      >
        <h1 className="text-4xl font-bold bg-gradient-to-r from-brand-600 to-accent-600 bg-clip-text text-transparent mb-2">
          My Favorites
        </h1>
        <p className="text-slate-600">Your saved items are waiting for you</p>
      </motion.div>

      {favorites.length === 0 ? (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="text-center py-16"
        >
          <Heart size={64} className="mx-auto text-slate-300 mb-4" />
          <h2 className="text-2xl font-bold text-slate-900 mb-2">No favorites yet</h2>
          <p className="text-slate-600">Start adding items to your favorites!</p>
        </motion.div>
      ) : (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {favorites.map((item) => (
            <motion.div
              key={item.id}
              whileHover={{ y: -8 }}
              className="card overflow-hidden group"
            >
              <div className="relative h-56 bg-slate-100">
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                />
                <button className="absolute top-4 right-4 p-2 bg-white rounded-full shadow-md hover:bg-accent-50 text-accent-600">
                  <Heart size={20} fill="currentColor" />
                </button>
              </div>
              <div className="p-4">
                <h3 className="font-semibold text-lg mb-2">{item.title}</h3>
                <div className="flex items-center justify-between">
                  <p className="text-2xl font-bold text-brand-600">{item.price}</p>
                  <button className="btn-primary">
                    <ShoppingCart size={18} />
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      )}
    </div>
  )
}

export default Favorites
