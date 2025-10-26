"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import Navbar from "@/components/Navbar"
import LeadFormModal from "@/components/LeadFormModal"
import { ArrowLeft } from "lucide-react"

export default function NewLeadPage() {
   const router = useRouter()
   const [isModalOpen, setIsModalOpen] = useState(true)

   const handleClose = () => {
      setIsModalOpen(false)
      router.push("/leads")
   }

   const handleSuccess = () => {
      setIsModalOpen(false)
      router.push("/leads")
   }

   return (
      <div className='min-h-screen bg-gray-50'>
      
         <Navbar currentPage='new-lead' />

         <div className='max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8'>
           
            <div className='flex items-center space-x-4 mb-8'>
               <button
                  onClick={() => router.push("/leads")}
                  className='p-2 text-gray-400 hover:text-gray-600 transition-colors'
               >
                  <ArrowLeft className='w-6 h-6' />
               </button>
               <div>
                  <h1 className='text-3xl font-bold text-gray-900'>Add New Lead</h1>
                  <p className='text-gray-600 mt-2'>
                     Create a new lead to start tracking potential customers
                  </p>
               </div>
            </div>

      
            <LeadFormModal
               isOpen={isModalOpen}
               onClose={handleClose}
               onSuccess={handleSuccess}
            />
         </div>
      </div>
   )
}
