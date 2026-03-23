import React, { createContext, useState, useEffect } from 'react'
import authService from '../services/authService'

export const AuthContext = createContext()

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null)
  const [isAuthenticated, setIsAuthenticated] = useState(false)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  // Check if user is logged in on mount
  useEffect(() => {
    const { user: currentUser, token } = authService.getCurrentUser()
    if (currentUser && token) {
      setUser(currentUser)
      setIsAuthenticated(true)
    }
    setLoading(false)
  }, [])

  // Login function
  const login = async (email, password) => {
    setLoading(true)
    setError(null)
    try {
      const response = await authService.login(email, password)
      setUser(response.user)
      setIsAuthenticated(true)
      return response
    } catch (err) {
      setError(err.error || 'Login failed')
      throw err
    } finally {
      setLoading(false)
    }
  }

  // Signup function
  const signup = async (formData) => {
    setLoading(true)
    setError(null)
    try {
      const response = await authService.signup(formData)
      setUser(response.user)
      setIsAuthenticated(true)
      return response
    } catch (err) {
      setError(err.error || 'Signup failed')
      throw err
    } finally {
      setLoading(false)
    }
  }

  // Logout function
  const logout = async () => {
    setLoading(true)
    try {
      await authService.logout()
      setUser(null)
      setIsAuthenticated(false)
      setError(null)
    } finally {
      setLoading(false)
    }
  }

  // Update profile
  const updateProfile = async (profileData) => {
    try {
      const response = await authService.updateProfile(user.id, profileData)
      setUser(response.user)
      return response
    } catch (err) {
      setError('Profile update failed')
      throw err
    }
  }

  // Change password
  const changePassword = async (oldPassword, newPassword) => {
    try {
      await authService.changePassword(user.email, oldPassword, newPassword)
      setError(null)
      return { success: true }
    } catch (err) {
      setError(err.error || 'Password change failed')
      throw err
    }
  }

  const value = {
    user,
    isAuthenticated,
    loading,
    error,
    login,
    signup,
    logout,
    updateProfile,
    changePassword,
    setError
  }

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  )
}

export default AuthContext
