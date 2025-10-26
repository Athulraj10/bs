"use client"

import { useEffect } from "react"
import ProtectedRoute from "@/components/ProtectedRoute"
import EmployeeManagement from "@/components/EmployeeManagement"
import Navbar from "@/components/Navbar"

export default function EmployeesPage() {
   return (
      <ProtectedRoute>
         <div className='min-h-screen bg-gray-50'>
            <Navbar />
            <main className='p-6'>
               <EmployeeManagement />
            </main>
         </div>
      </ProtectedRoute>
   )
}
