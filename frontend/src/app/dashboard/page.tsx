"use client"

import { useEffect } from "react"
import { useAuth } from "@/contexts/AuthContext"
import { useLeads } from "@/contexts/LeadContext"
import ProtectedRoute from "@/components/ProtectedRoute"
import DashboardContent from "./DashboardContent"

export default function DashboardPage() {
   return (
      <ProtectedRoute>
         <DashboardContent />
      </ProtectedRoute>
   )
}
