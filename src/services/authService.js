// Mock Auth Service - Replace with your actual backend API

// Mock user database (in real app, this would be on backend)
const mockUsers = {
  'user@example.com': {
    id: 1,
    email: 'user@example.com',
    password: 'password123', // NEVER store plain passwords in real app!
    name: 'John Doe',
    phone: '+1 (555) 123-4567'
  }
}

const authService = {
  // Login user
  login: async (email, password) => {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        const user = mockUsers[email]
        if (user && user.password === password) {
          const userData = { ...user }
          delete userData.password
          const token = 'mock_jwt_token_' + Date.now()
          localStorage.setItem('authToken', token)
          localStorage.setItem('user', JSON.stringify(userData))
          resolve({ success: true, token, user: userData })
        } else {
          reject({ error: 'Invalid email or password' })
        }
      }, 500)
    })
  },

  // Register new user
  signup: async (formData) => {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        const { email, name, password, confirmPassword, phone } = formData

        // Validation
        if (!email || !name || !password || !confirmPassword) {
          reject({ error: 'All fields are required' })
          return
        }

        if (password !== confirmPassword) {
          reject({ error: 'Passwords do not match' })
          return
        }

        if (password.length < 8) {
          reject({ error: 'Password must be at least 8 characters' })
          return
        }

        if (mockUsers[email]) {
          reject({ error: 'Email already registered' })
          return
        }

        // Create new user
        const newUser = {
          id: Object.keys(mockUsers).length + 1,
          email,
          password,
          name,
          phone: phone || ''
        }

        mockUsers[email] = newUser
        const userData = { ...newUser }
        delete userData.password
        const token = 'mock_jwt_token_' + Date.now()
        localStorage.setItem('authToken', token)
        localStorage.setItem('user', JSON.stringify(userData))

        resolve({ success: true, token, user: userData })
      }, 500)
    })
  },

  // Logout user
  logout: async () => {
    return new Promise((resolve) => {
      setTimeout(() => {
        localStorage.removeItem('authToken')
        localStorage.removeItem('user')
        resolve({ success: true })
      }, 300)
    })
  },

  // Get current user
  getCurrentUser: () => {
    const user = localStorage.getItem('user')
    const token = localStorage.getItem('authToken')
    return { user: user ? JSON.parse(user) : null, token }
  },

  // Update user profile
  updateProfile: async (userId, profileData) => {
    return new Promise((resolve) => {
      setTimeout(() => {
        const user = Object.values(mockUsers).find(u => u.id === userId)
        if (user) {
          Object.assign(user, profileData)
          localStorage.setItem('user', JSON.stringify({ ...user, password: undefined }))
          resolve({ success: true, user: { ...user, password: undefined } })
        }
      }, 400)
    })
  },

  // Change password
  changePassword: async (email, oldPassword, newPassword) => {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        const user = mockUsers[email]
        if (!user || user.password !== oldPassword) {
          reject({ error: 'Current password is incorrect' })
          return
        }
        user.password = newPassword
        resolve({ success: true })
      }, 400)
    })
  }
}

export default authService
