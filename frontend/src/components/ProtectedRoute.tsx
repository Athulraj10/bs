"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { useAuth } from "@/contexts/AuthContext"
import LoadingSpinner from "./LoadingSpinner"

interface ProtectedRouteProps {
   children: React.ReactNode
}

export default function ProtectedRoute({ children }: ProtectedRouteProps) {
   const { isAuthenticated, loading } = useAuth()
   const router = useRouter()
   const [mounted, setMounted] = useState(false)

   useEffect(() => {
      setMounted(true)
   }, [])

   useEffect(() => {
      if (mounted && !loading && !isAuthenticated) {
         router.push("/login")
      }
   }, [isAuthenticated, loading, mounted, router])

  
   if (!mounted) {
      return <LoadingSpinner fullScreen text='Initializing...' />
   }

   
   if (loading) {
      return <LoadingSpinner fullScreen text='Authenticating...' />
   }

 
   if (!isAuthenticated) {
      return null
   }

  
   return <>{children}</>
}
