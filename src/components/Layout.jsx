import { Link, NavLink, Outlet } from 'react-router-dom'
import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { Menu, X, Heart, Cog, Shirt, Home as HomeIcon, LogIn, UserPlus, ShoppingCart, LogOut } from 'lucide-react'
import { useAuth } from '../hooks/useAuth'
import cartService from '../services/cartService'

const LayoutComponent = () => {
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const [cartCount, setCartCount] = useState(0)
  const { user, isAuthenticated, logout } = useAuth()

  useEffect(() => {
    const updateCartCount = () => {
      const items = cartService.getCart()
      setCartCount(items.length)
    }
    
    updateCartCount()
    
    // Listen for storage changes (cart updates)
    window.addEventListener('storage', updateCartCount)
    return () => window.removeEventListener('storage', updateCartCount)
  }, [])

  const menuItems = [
    { path: '/', label: 'Home', icon: HomeIcon },
    { path: '/clothes', label: 'Shop', icon: Shirt },
    { path: '/cart', label: 'Cart', icon: ShoppingCart, badge: cartCount },
    { path: '/favorites', label: 'Favorites', icon: Heart },
    { path: '/settings', label: 'Settings', icon: Cog },
  ]

  const handleLogout = () => {
    logout()
    setSidebarOpen(false)
  }

  return (
    <div className="min-h-screen flex bg-slate-50">
      {/* Desktop Sidebar - Always visible */}
      <aside className="hidden lg:block w-72 h-screen bg-gradient-to-b from-slate-900 via-slate-800 to-slate-900 text-white overflow-y-auto fixed left-0 shadow-2xl">
        <div className="p-6 border-b border-slate-700">
          <Link to="/" className="text-2xl font-bold flex items-center gap-3 hover:opacity-80 transition-opacity">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-brand-500 to-accent-500 flex items-center justify-center">
              <ShoppingCart size={24} />
            </div>
            <span className="bg-gradient-to-r from-brand-400 to-accent-400 bg-clip-text text-transparent">StyleHub</span>
          </Link>
        </div>

        <nav className="px-4 py-6 space-y-2">
          {menuItems.map((item) => {
            const Icon = item.icon
            return (
              <NavLink
                key={item.path}
                to={item.path}
                className={({ isActive }) =>
                  `flex items-center gap-3 px-4 py-3 rounded-xl font-medium transition-all relative ${
                    isActive
                      ? 'bg-gradient-to-r from-brand-500 to-accent-500 shadow-lg'
                      : 'text-slate-300 hover:bg-slate-700 hover:text-white'
                  }`
                }
              >
                <Icon size={20} />
                <span>{item.label}</span>
                {item.badge > 0 && (
                  <motion.span
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    className="ml-auto bg-red-500 text-white text-xs font-bold px-2.5 py-1 rounded-full"
                  >
                    {item.badge}
                  </motion.span>
                )}
              </NavLink>
            )
          })}
        </nav>

        {/* User Info & Logout */}
        {isAuthenticated && (
          <div className="absolute bottom-6 left-0 right-0 px-4 space-y-3 border-t border-slate-700 pt-6">
            <div className="px-4 py-3 bg-slate-700 rounded-xl">
              <p className="text-sm text-slate-400">Logged in as</p>
              <p className="font-semibold text-white truncate">{user?.name || user?.email}</p>
            </div>
            <button
              onClick={handleLogout}
              className="w-full flex items-center gap-2 px-4 py-2.5 bg-red-600 hover:bg-red-700 rounded-xl font-semibold transition-colors text-white"
            >
              <LogOut size={18} />
              Logout
            </button>
          </div>
        )}
      </aside>

      {/* Mobile Sidebar - Animated */}
      <motion.aside
        initial={false}
        animate={{ x: sidebarOpen ? 0 : -300 }}
        transition={{ duration: 0.3 }}
        className="fixed lg:hidden w-72 h-screen bg-gradient-to-b from-slate-900 via-slate-800 to-slate-900 text-white overflow-y-auto z-40 shadow-2xl"
      >
        <div className="p-6 border-b border-slate-700">
          <Link to="/" className="text-2xl font-bold flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-brand-500 to-accent-500 flex items-center justify-center">
              <ShoppingCart size={24} />
            </div>
            <span className="bg-gradient-to-r from-brand-400 to-accent-400 bg-clip-text text-transparent">StyleHub</span>
          </Link>
        </div>

        <nav className="px-4 py-6 space-y-2">
          {menuItems.map((item) => {
            const Icon = item.icon
            return (
              <NavLink
                key={item.path}
                to={item.path}
                onClick={() => setSidebarOpen(false)}
                className={({ isActive }) =>
                  `flex items-center gap-3 px-4 py-3 rounded-xl font-medium transition-all relative ${
                    isActive
                      ? 'bg-gradient-to-r from-brand-500 to-accent-500 shadow-lg'
                      : 'text-slate-300 hover:bg-slate-700 hover:text-white'
                  }`
                }
              >
                <Icon size={20} />
                <span>{item.label}</span>
                {item.badge > 0 && (
                  <motion.span
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    className="ml-auto bg-red-500 text-white text-xs font-bold px-2.5 py-1 rounded-full"
                  >
                    {item.badge}
                  </motion.span>
                )}
              </NavLink>
            )
          })}
        </nav>

        {/* User Info & Logout */}
        {isAuthenticated && (
          <div className="px-4 space-y-3 border-t border-slate-700 pt-6 mt-6">
            <div className="px-4 py-3 bg-slate-700 rounded-xl">
              <p className="text-sm text-slate-400">Logged in as</p>
              <p className="font-semibold text-white truncate text-sm">{user?.name || user?.email}</p>
            </div>
            <button
              onClick={handleLogout}
              className="w-full flex items-center gap-2 px-4 py-2.5 bg-red-600 hover:bg-red-700 rounded-xl font-semibold transition-colors text-white text-sm"
            >
              <LogOut size={18} />
              Logout
            </button>
          </div>
        )}
      </motion.aside>

      {/* Main Content */}
      <div className="flex-1 flex flex-col lg:ml-72">
        {/* Top Navbar */}
        <header className="bg-white border-b border-slate-200 sticky top-0 z-20 shadow-sm">
          <div className="px-6 flex items-center justify-between h-16">
            {/* Mobile menu button */}
            <button
              onClick={() => setSidebarOpen(!sidebarOpen)}
              className="lg:hidden p-2 hover:bg-slate-100 rounded-lg transition-colors"
            >
              {sidebarOpen ? <X size={24} className="text-slate-900" /> : <Menu size={24} className="text-slate-900" />}
            </button>

            {/* Logo for mobile */}
            <Link to="/" className="lg:hidden text-xl font-bold flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-brand-600 to-accent-600 flex items-center justify-center">
                <ShoppingCart size={18} className="text-white" />
              </div>
              <span className="bg-gradient-to-r from-brand-600 to-accent-600 bg-clip-text text-transparent">StyleHub</span>
            </Link>

            <div className="flex-1" />

            {/* Auth buttons */}
            <div className="flex items-center gap-3">
              {/* Cart Badge */}
              <Link
                to="/cart"
                className="relative p-2 hover:bg-slate-100 rounded-lg transition-colors"
              >
                <ShoppingCart size={24} className="text-slate-900" />
                {cartCount > 0 && (
                  <motion.span
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    className="absolute -top-1 -right-1 bg-red-500 text-white text-xs font-bold w-5 h-5 rounded-full flex items-center justify-center"
                  >
                    {cartCount}
                  </motion.span>
                )}
              </Link>

              {isAuthenticated ? (
                <div className="flex items-center gap-2">
                  <div className="hidden sm:block text-right">
                    <p className="text-sm font-semibold text-slate-900">{user?.name || user?.email}</p>
                    <p className="text-xs text-slate-500">Customer</p>
                  </div>
                  <button
                    onClick={handleLogout}
                    className="hidden sm:flex items-center gap-2 px-4 py-2 rounded-lg bg-red-50 text-red-600 font-semibold hover:bg-red-100 transition-colors"
                  >
                    <LogOut size={18} />
                    Logout
                  </button>
                </div>
              ) : (
                <>
                  <Link
                    to="/login"
                    className="hidden sm:flex items-center gap-2 px-4 py-2 rounded-lg border-2 border-brand-600 text-brand-600 font-semibold hover:bg-brand-50 transition-colors"
                  >
                    <LogIn size={18} />
                    Login
                  </Link>
                  <Link
                    to="/signup"
                    className="btn-primary flex items-center gap-2 hidden sm:flex"
                  >
                    <UserPlus size={18} />
                    Sign Up
                  </Link>
                  <Link
                    to="/signup"
                    className="btn-primary flex items-center gap-2 sm:hidden"
                  >
                    <UserPlus size={18} />
                  </Link>
                </>
              )}
            </div>
          </div>
        </header>

        {/* Page Content */}
        <main className="flex-1 p-6 container-layout max-w-7xl mx-auto w-full">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
          >
            <Outlet />
          </motion.div>
        </main>

        {/* Footer */}
        <footer className="bg-gradient-to-r from-slate-900 via-slate-800 to-slate-900 text-white py-12 mt-auto">
          <div className="container-layout max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-8 px-6">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-brand-500 to-accent-500 flex items-center justify-center">
                  <ShoppingCart size={20} />
                </div>
                <h3 className="font-bold text-lg">StyleHub</h3>
              </div>
              <p className="text-slate-400 text-sm">Premium clothing for the modern lifestyle. Curated collections and exceptional quality.</p>
            </div>
            <div>
              <h4 className="font-semibold mb-4 text-white">Shop</h4>
              <ul className="space-y-2 text-slate-400 text-sm">
                <li><a href="#" className="hover:text-white hover:translate-x-1 transition-all inline-block">New Arrivals</a></li>
                <li><a href="#" className="hover:text-white hover:translate-x-1 transition-all inline-block">Best Sellers</a></li>
                <li><a href="#" className="hover:text-white hover:translate-x-1 transition-all inline-block">Sale</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4 text-white">Support</h4>
              <ul className="space-y-2 text-slate-400 text-sm">
                <li><a href="#" className="hover:text-white hover:translate-x-1 transition-all inline-block">Contact Us</a></li>
                <li><a href="#" className="hover:text-white hover:translate-x-1 transition-all inline-block">Shipping Info</a></li>
                <li><a href="#" className="hover:text-white hover:translate-x-1 transition-all inline-block">Returns</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4 text-white">Legal</h4>
              <ul className="space-y-2 text-slate-400 text-sm">
                <li><a href="#" className="hover:text-white hover:translate-x-1 transition-all inline-block">Privacy Policy</a></li>
                <li><a href="#" className="hover:text-white hover:translate-x-1 transition-all inline-block">Terms of Service</a></li>
              </ul>
            </div>
          </div>
          <div className="container-layout max-w-7xl mx-auto border-t border-slate-700 mt-8 pt-8 text-center text-slate-400 text-sm px-6">
            <p>&copy; 2024 StyleHub. All rights reserved. | Designed with ❤️ for fashion lovers</p>
          </div>
        </footer>
      </div>

      {/* Overlay for mobile */}
      {sidebarOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 bg-black bg-opacity-50 z-30 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}
    </div>
  )
}

export default LayoutComponent
