"use client"

import React, { useState } from "react"
import Link from "next/link"
import { useAuth } from "@/contexts/AuthContext"
import { useRouter, usePathname } from "next/navigation"

interface NavbarProps {
   currentPage?: string
}

export default function Navbar({ currentPage }: NavbarProps) {
   const [isMenuOpen, setIsMenuOpen] = useState(false)
   const [isProfileOpen, setIsProfileOpen] = useState(false)
   const { user, logout } = useAuth()
   const router = useRouter()
   const pathname = usePathname()

   const handleLogout = () => {
      logout()
      router.push("/login")
   }

   const navigation = [
      { name: "Dashboard", href: "/dashboard" },
      { name: "Leads", href: "/leads" },
      { name: "Employees", href: "/employees" },
      { name: "Add Lead", href: "/leads/new" },
      { name: "Analytics", href: "/analytics" },
   ]

   const isActive = (href: string) => {
      const activePage = currentPage || pathname
      if (href === "/dashboard")
         return activePage === "/dashboard" || activePage === "dashboard"
      if (href === "/leads") return activePage === "/leads" || activePage === "leads"
      if (href === "/employees")
         return activePage === "/employees" || activePage === "employees"
      if (href === "/leads/new")
         return activePage === "/leads/new" || activePage === "new-lead"
      if (href === "/analytics")
         return activePage === "/analytics" || activePage === "analytics"
      if (href === "/celebration-demo")
         return activePage === "/celebration-demo" || activePage === "celebration-demo"
      return false
   }

   return (
      <nav className='bg-white shadow-lg border-b border-gray-200'>
         <div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8'>
            <div className='flex justify-between h-16'>
           
               <div className='flex items-center'>
                  <Link href='/dashboard' className='flex items-center space-x-2'>
                     <span className='text-xl font-bold text-gray-900'>Panel</span>
                  </Link>
               </div>

               
               <div className='hidden md:flex items-center space-x-8'>
                  {navigation.map((item) => {
                     return (
                        <Link
                           key={item.name}
                           href={item.href}
                           className={`flex items-center space-x-2 px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                              isActive(item.href)
                                 ? "bg-primary-100 text-primary-700"
                                 : "text-gray-600 hover:text-gray-900 hover:bg-gray-100"
                           }`}
                        >
                           <span>{item.name}</span>
                        </Link>
                     )
                  })}
               </div>

          
               <div className='flex items-center space-x-4'>
               
                  <div className='relative'>
                     <button
                        onClick={() => setIsProfileOpen(!isProfileOpen)}
                        className='flex items-center space-x-2 p-2 rounded-md hover:bg-gray-100 transition-colors'
                     >
                        <div className='hidden md:block text-left'>
                           <p className='text-sm font-medium text-gray-900'>
                              {user?.name}
                           </p>
                           <p className='text-xs text-gray-500 capitalize'>
                              {user?.role}
                           </p>
                        </div>
                     </button>

                  
                     {isProfileOpen && (
                        <div className='absolute right-0 mt-2 w-48 bg-white rounded-md shadow-lg py-1 z-50 border border-gray-200'>
                           <div className='px-4 py-2 border-b border-gray-100'>
                              <p className='text-sm font-medium text-gray-900'>
                                 {user?.name}
                              </p>
                              <p className='text-xs text-gray-500'>{user?.email}</p>
                           </div>
                           <Link
                              href='/profile'
                              className='flex items-center space-x-2 px-4 py-2 text-sm text-gray-700 hover:bg-gray-100'
                              onClick={() => setIsProfileOpen(false)}
                           >
                              <span>Profile</span>
                           </Link>
                           <Link
                              href='/settings'
                              className='flex items-center space-x-2 px-4 py-2 text-sm text-gray-700 hover:bg-gray-100'
                              onClick={() => setIsProfileOpen(false)}
                           >
                              <span>Settings</span>
                           </Link>
                           <button
                              onClick={handleLogout}
                              className='flex items-center space-x-2 w-full px-4 py-2 text-sm text-gray-700 hover:bg-gray-100'
                           >
                              <span>Logout</span>
                           </button>
                        </div>
                     )}
                  </div>

                 
                  <button
                     onClick={() => setIsMenuOpen(!isMenuOpen)}
                     className='md:hidden p-2 text-gray-400 hover:text-gray-600'
                  >
                     <span className='text-xl'>{isMenuOpen ? "✕" : "☰"}</span>
                  </button>
               </div>
            </div>

        
            {isMenuOpen && (
               <div className='md:hidden border-t border-gray-200'>
                  <div className='px-2 pt-2 pb-3 space-y-1'>
                     {navigation.map((item) => {
                        return (
                           <Link
                              key={item.name}
                              href={item.href}
                              className={`flex items-center space-x-2 px-3 py-2 rounded-md text-base font-medium transition-colors ${
                                 isActive(item.href)
                                    ? "bg-primary-100 text-primary-700"
                                    : "text-gray-600 hover:text-gray-900 hover:bg-gray-100"
                              }`}
                              onClick={() => setIsMenuOpen(false)}
                           >
                              <span>{item.name}</span>
                           </Link>
                        )
                     })}
                  </div>
               </div>
            )}
         </div>

      
         {isProfileOpen && (
            <div className='fixed inset-0 z-40' onClick={() => setIsProfileOpen(false)} />
         )}
      </nav>
   )
}
