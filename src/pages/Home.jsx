import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowRight, Zap, Shield, Truck } from 'lucide-react'

const Home = () => {
  return (
    <div>
      {/* Hero Section */}
      <motion.section
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="relative mb-16 rounded-3xl overflow-hidden"
      >
        <div className="absolute inset-0 bg-gradient-to-r from-brand-600 via-accent-500 to-brand-700 opacity-90" />
        <div className="absolute inset-0">
          <div className="absolute top-20 right-20 w-72 h-72 bg-white opacity-10 rounded-full blur-3xl" />
          <div className="absolute bottom-20 left-20 w-96 h-96 bg-white opacity-5 rounded-full blur-3xl" />
        </div>

        <div className="relative z-10 px-8 py-20 sm:px-12 sm:py-24 text-center text-white">
          <motion.h1
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.2, duration: 0.6 }}
            className="text-5xl sm:text-6xl font-bold mb-6 leading-tight"
          >
            Elevate Your <br /> Style Game
          </motion.h1>

          <motion.p
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.4, duration: 0.6 }}
            className="text-lg sm:text-xl text-white/90 mb-8 max-w-2xl mx-auto"
          >
            Discover premium clothing that brings your unique personality to life. Shop our curated collection of timeless pieces and contemporary styles.
          </motion.p>

          <motion.div
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.6, duration: 0.6 }}
            className="flex gap-4 justify-center flex-wrap"
          >
            <Link
              to="/clothes"
              className="btn-primary bg-white text-brand-600 hover:white flex items-center gap-2"
            >
              Shop Now
              <ArrowRight size={20} />
            </Link>
            <button className="px-8 py-3 border-2 border-white text-white font-semibold rounded-lg hover:bg-white/10 transition-colors">
              Learn More
            </button>
          </motion.div>
        </div>
      </motion.section>

      {/* Features */}
      <motion.section
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true }}
        className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16"
      >
        {[
          {
            icon: Zap,
            title: 'Fast Delivery',
            description: 'Get your orders delivered in 2-3 business days worldwide',
          },
          {
            icon: Shield,
            title: 'Secure Payment',
            description: 'Your payment and personal information is 100% secure',
          },
          {
            icon: Truck,
            title: 'Easy Returns',
            description: '30-day money back guarantee on all purchases',
          },
        ].map((feature, idx) => {
          const Icon = feature.icon
          return (
            <motion.div
              key={idx}
              initial={{ y: 20, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              transition={{ delay: idx * 0.1, duration: 0.5 }}
              viewport={{ once: true }}
              className="card p-8 text-center hover:shadow-card-hover"
            >
              <div className="flex justify-center mb-4">
                <div className="p-4 bg-gradient-to-r from-brand-100 to-accent-100 rounded-full">
                  <Icon className="text-brand-600" size={32} />
                </div>
              </div>
              <h3 className="font-bold text-lg mb-2">{feature.title}</h3>
              <p className="text-slate-600 text-sm">{feature.description}</p>
            </motion.div>
          )
        })}
      </motion.section>

      {/* Collections Preview */}
      <motion.section
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true }}
      >
        <h2 className="text-3xl font-bold mb-8">Featured Collections</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {[
            {
              title: 'Summer Collection',
              color: 'from-accent-400 to-accent-600',
              description: 'Light, breathable, and stylish',
            },
            {
              title: 'Winter Essentials',
              color: 'from-brand-400 to-brand-600',
              description: 'Warm and cozy for cold days',
            },
          ].map((collection, idx) => (
            <motion.div
              key={idx}
              whileHover={{ y: -8 }}
              className={`rounded-2xl bg-gradient-to-r ${collection.color} p-8 text-white cursor-pointer overflow-hidden relative group`}
            >
              <div className="absolute inset-0 opacity-20 group-hover:opacity-30 transition-opacity">
                <div className="absolute -right-20 -top-20 w-64 h-64 bg-white rounded-full opacity-10" />
              </div>
              <div className="relative z-10">
                <h3 className="text-2xl font-bold mb-2">{collection.title}</h3>
                <p className="text-white/80 mb-4">{collection.description}</p>
                <button className="text-white font-semibold flex items-center gap-2 hover:gap-3 transition-all">
                  Explore
                  <ArrowRight size={20} />
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.section>
    </div>
  )
}

export default Home
