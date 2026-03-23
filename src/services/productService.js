// Product/Clothes API Service

const productService = {
  // Get all products
  getProducts: async (limit = 12) => {
    try {
      const response = await fetch(`https://fakestoreapi.com/products?limit=${limit}`)
      if (!response.ok) throw new Error('Failed to fetch products')
      const data = await response.json()
      return { success: true, data }
    } catch (error) {
      return { success: false, error: error.message }
    }
  },

  // Get single product
  getProduct: async (id) => {
    try {
      const response = await fetch(`https://fakestoreapi.com/products/${id}`)
      if (!response.ok) throw new Error('Failed to fetch product')
      const data = await response.json()
      return { success: true, data }
    } catch (error) {
      return { success: false, error: error.message }
    }
  },

  // Get products by category
  getProductsByCategory: async (category) => {
    try {
      const response = await fetch(`https://fakestoreapi.com/products/category/${category}`)
      if (!response.ok) throw new Error('Failed to fetch products')
      const data = await response.json()
      return { success: true, data }
    } catch (error) {
      return { success: false, error: error.message }
    }
  },

  // Get categories
  getCategories: async () => {
    try {
      const response = await fetch('https://fakestoreapi.com/products/categories')
      if (!response.ok) throw new Error('Failed to fetch categories')
      const data = await response.json()
      return { success: true, data }
    } catch (error) {
      return { success: false, error: error.message }
    }
  },

  // Search products
  searchProducts: async (query) => {
    try {
      const response = await fetch(`https://fakestoreapi.com/products`)
      if (!response.ok) throw new Error('Failed to fetch products')
      const data = await response.json()
      const filtered = data.filter(p =>
        p.title.toLowerCase().includes(query.toLowerCase()) ||
        p.description.toLowerCase().includes(query.toLowerCase())
      )
      return { success: true, data: filtered }
    } catch (error) {
      return { success: false, error: error.message }
    }
  },

  // Add product (for admin)
  addProduct: async (productData) => {
    return new Promise((resolve) => {
      setTimeout(() => {
        const newProduct = {
          id: Math.random() * 1000,
          ...productData,
          createdAt: new Date().toISOString()
        }
        resolve({ success: true, data: newProduct })
      }, 500)
    })
  },

  // Update product (for admin)
  updateProduct: async (id, productData) => {
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve({
          success: true,
          data: { id, ...productData, updatedAt: new Date().toISOString() }
        })
      }, 500)
    })
  },

  // Delete product (for admin)
  deleteProduct: async (id) => {
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve({ success: true, message: 'Product deleted' })
      }, 400)
    })
  }
}

export default productService
