"use client"

import { createContext, useContext, useState, useEffect, type ReactNode } from "react"

interface AuthContextType {
  isAdmin: boolean
  login: (username: string, password: string) => boolean
  logout: () => void
  isAuthenticated: boolean
  user: { email: string; name: string } | null
  loginWithGoogle: () => Promise<void>
  loginWithApple: () => Promise<void>
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

export function AuthProvider({ children }: { children: ReactNode }) {
  const [isAdmin, setIsAdmin] = useState(false)
  const [isAuthenticated, setIsAuthenticated] = useState(false)
  const [user, setUser] = useState<{ email: string; name: string } | null>(null)

  useEffect(() => {
    const adminStatus = localStorage.getItem("isAdmin") === "true"
    const authStatus = localStorage.getItem("isAuthenticated") === "true"
    const userData = localStorage.getItem("user")

    setIsAdmin(adminStatus)
    setIsAuthenticated(authStatus)
    if (userData) {
      setUser(JSON.parse(userData))
    }
  }, [])

  const login = (username: string, password: string) => {
    if (username === "DBA" && password === "Sucesso") {
      setIsAdmin(true)
      localStorage.setItem("isAdmin", "true")
      return true
    }
    return false
  }

  const logout = () => {
    setIsAdmin(false)
    setIsAuthenticated(false)
    setUser(null)
    localStorage.removeItem("isAdmin")
    localStorage.removeItem("isAuthenticated")
    localStorage.removeItem("user")
  }

  const loginWithGoogle = async () => {
    // TODO: Implement real Google OAuth
    const mockUser = {
      email: "user@gmail.com",
      name: "Google User",
    }
    setUser(mockUser)
    setIsAuthenticated(true)
    localStorage.setItem("isAuthenticated", "true")
    localStorage.setItem("user", JSON.stringify(mockUser))
  }

  const loginWithApple = async () => {
    // TODO: Implement real Apple Sign In
    const mockUser = {
      email: "user@icloud.com",
      name: "Apple User",
    }
    setUser(mockUser)
    setIsAuthenticated(true)
    localStorage.setItem("isAuthenticated", "true")
    localStorage.setItem("user", JSON.stringify(mockUser))
  }

  return (
    <AuthContext.Provider value={{ isAdmin, login, logout, isAuthenticated, user, loginWithGoogle, loginWithApple }}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (!context) {
    throw new Error("useAuth must be used within AuthProvider")
  }
  return context
}
