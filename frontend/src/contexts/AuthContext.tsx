"use client"

import React, { createContext, useContext, useState, useEffect } from "react"
import api from "@/lib/api"
import toast from "react-hot-toast"

interface User {
   id: string
   name: string
   email: string
   role: string
   isActive: boolean
}

interface AuthContextType {
   user: User | null
   loading: boolean
   isAuthenticated: boolean
   login: (email: string, password: string) => Promise<boolean>
   logout: () => void
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

export const useAuth = () => {
   const context = useContext(AuthContext)
   if (context === undefined) {
      throw new Error("useAuth must be used within an AuthProvider")
   }
   return context
}

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
   const [user, setUser] = useState<User | null>(null)
   const [loading, setLoading] = useState(true)
   const [initialized, setInitialized] = useState(false)

   useEffect(() => {
      const initAuth = async () => {
         try {
            const token = localStorage.getItem("adminToken")
            if (token) {
               try {
                  const response = await api.get("/api/auth/me")
                  setUser(response.data.data.user)
               } catch (error) {
                  localStorage.removeItem("adminToken")
                  setUser(null)
               }
            }
         } catch (error) {
            
            setUser(null)
         } finally {
            setLoading(false)
            setInitialized(true)
         }
      }

      initAuth()
   }, [])

   const login = async (email: string, password: string): Promise<boolean> => {
      try {
         const response = await api.post("/api/auth/login", { email, password })
         const { token, user } = response.data.data

         localStorage.setItem("adminToken", token)
         setUser(user)
         toast.success("Login successful!")
         return true
      } catch (error: any) {
         toast.error(error.message || "Login failed")
         return false
      }
   }

   const logout = () => {
      localStorage.removeItem("adminToken")
      setUser(null)
      toast.success("Logged out successfully")
   }

   const value = {
      user,
      loading: loading || !initialized,
      isAuthenticated: !!user,
      login,
      logout,
   }

   return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}
