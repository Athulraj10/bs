"use client"

import { useEffect, useState } from "react"
import { useAuth } from "@/contexts/AuthContext"
import LoadingSpinner from "@/components/LoadingSpinner"

interface AuthWrapperProps {
   children: React.ReactNode
}

export default function AuthWrapper({ children }: AuthWrapperProps) {
   const { loading } = useAuth()
   const [mounted, setMounted] = useState(false)

   useEffect(() => {
      setMounted(true)
   }, [])

   if (!mounted) {
      return <LoadingSpinner fullScreen text='Initializing...' />
   }

   if (loading) {
      return <LoadingSpinner fullScreen text='Authenticating...' />
   }

   return <>{children}</>
}
