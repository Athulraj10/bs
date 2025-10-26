"use client"

import { useState } from "react"
import Navbar from "@/components/Navbar"
import DraggableLeads from "@/components/DraggableLeads"
import LeadFormModal from "@/components/LeadFormModal"

export default function LeadsPage() {
   const [isModalOpen, setIsModalOpen] = useState(false)

   return (
      <div className='min-h-screen bg-gray-50'>

         <Navbar currentPage='leads' />

         <div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8'>
       
            <div className='flex items-center justify-between mb-8'>
               <div>
                  <h1 className='text-3xl font-bold text-gray-900'>Lead Management</h1>
                
               </div>
               <button
                  onClick={() => setIsModalOpen(true)}
                  className='bg-primary-600 text-white px-6 py-3 rounded-lg hover:bg-primary-700 transition-colors flex items-center space-x-2'
               >
                  <span>Add New Lead</span>
               </button>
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
