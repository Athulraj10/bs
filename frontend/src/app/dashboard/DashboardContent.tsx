"use client"

import { useEffect, useState } from "react"
import { useAuth } from "@/contexts/AuthContext"
import { useLeads } from "@/contexts/LeadContext"
import Navbar from "@/components/Navbar"
import DraggableLeads from "@/components/DraggableLeads"
import LeadFormModal from "@/components/LeadFormModal"
import LoadingSpinner from "@/components/LoadingSpinner"

export default function DashboardContent() {
   const { user } = useAuth()
   const { leads, loading, fetchLeads, getLeadStats } = useLeads()
   const [isModalOpen, setIsModalOpen] = useState(false)

   useEffect(() => {
      fetchLeads()
   }, [fetchLeads])

   const stats = getLeadStats()

   if (loading) {
      return <LoadingSpinner fullScreen text='Loading dashboard...' />
   }

   return (
      <div className='min-h-screen bg-gray-50'>
        
         <Navbar currentPage='dashboard' />

         <div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8'>
        
            <div className='mb-8'>
               <h1 className='text-3xl font-bold text-gray-900'>
                  Welcome back, {user?.name}!
               </h1>
             
            </div>

            <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8'>
               <div className='bg-white rounded-xl shadow-sm border border-gray-200 p-6'>
                  <div className='flex items-center'>
                     <div className='p-2 bg-blue-100 rounded-lg'>
                      
                     </div>
                     <div className='ml-4'>
                        <p className='text-sm font-medium text-gray-600'>Total Leads</p>
                        <p className='text-2xl font-bold text-gray-900'>{stats.total}</p>
                     </div>
                  </div>
               </div>

               <div className='bg-white rounded-xl shadow-sm border border-gray-200 p-6'>
                  <div className='flex items-center'>
                    
                     <div className='ml-4'>
                        <p className='text-sm font-medium text-gray-600'>Qualified</p>
                        <p className='text-2xl font-bold text-gray-900'>
                           {stats.qualified}
                        </p>
                     </div>
                  </div>
               </div>

               <div className='bg-white rounded-xl shadow-sm border border-gray-200 p-6'>
                  <div className='flex items-center'>
                     <div className='ml-4'>
                        <p className='text-sm font-medium text-gray-600'>Closed Won</p>
                        <p className='text-2xl font-bold text-gray-900'>
                           {stats["closed-won"]}
                        </p>
                     </div>
                  </div>
               </div>

               <div className='bg-white rounded-xl shadow-sm border border-gray-200 p-6'>
                  <div className='flex items-center'>
                     <div className='ml-4'>
                        <p className='text-sm font-medium text-gray-600'>New This Week</p>
                        <p className='text-2xl font-bold text-gray-900'>{stats.new}</p>
                     </div>
                  </div>
               </div>
            </div>

            <div className='bg-white rounded-xl shadow-sm border border-gray-200 p-6 mb-8'>
               <div className='flex items-center justify-between'>
                  <div>
                     <h3 className='text-lg font-semibold text-gray-900'>
                        Quick Actions
                     </h3>
                     <p className='text-gray-600'>Manage your leads efficiently</p>
                  </div>
                  <button
                     onClick={() => setIsModalOpen(true)}
                     className='bg-primary-600 text-white px-6 py-3 rounded-lg hover:bg-primary-700 transition-colors flex items-center space-x-2'
                  >
                     <span>Add New Lead</span>
                  </button>
               </div>
            </div>

            <DraggableLeads />
         </div>

         <LeadFormModal
            isOpen={isModalOpen}
            onClose={() => setIsModalOpen(false)}
            onSuccess={() => setIsModalOpen(false)}
         />
      </div>
   )
}
