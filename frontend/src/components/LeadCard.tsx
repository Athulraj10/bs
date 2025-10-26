"use client"

import { useState } from "react"
import { Lead } from "@/contexts/LeadContext"
import {
   Mail,
   Phone,
   Building,
   Calendar,
   DollarSign,
   Edit,
   Trash2,
   MoreVertical,
} from "lucide-react"
import { useLeads } from "@/contexts/LeadContext"
import LeadFormModal from "./LeadFormModal"

interface LeadCardProps {
   lead: Lead
}

const statusColors = {
   new: "bg-blue-100 text-blue-800",
   contacted: "bg-yellow-100 text-yellow-800",
   qualified: "bg-green-100 text-green-800",
   proposal: "bg-purple-100 text-purple-800",
   negotiation: "bg-pink-100 text-pink-800",
   "closed-won": "bg-emerald-100 text-emerald-800",
   "closed-lost": "bg-red-100 text-red-800",
}

const statusLabels = {
   new: "New",
   contacted: "Contacted",
   qualified: "Qualified",
   proposal: "Proposal",
   negotiation: "Negotiation",
   "closed-won": "Closed Won",
   "closed-lost": "Closed Lost",
}

export default function LeadCard({ lead }: LeadCardProps) {
   const [showMenu, setShowMenu] = useState(false)
   const [isEditModalOpen, setIsEditModalOpen] = useState(false)
   const { deleteLead } = useLeads()

   const handleDelete = async () => {
      if (window.confirm("Are you sure you want to delete this lead?")) {
         await deleteLead(lead._id)
         setShowMenu(false)
      }
   }

   const formatDate = (dateString: string) => {
      return new Date(dateString).toLocaleDateString()
   }

   const formatCurrency = (amount: number) => {
      return new Intl.NumberFormat("en-US", {
         style: "currency",
         currency: "USD",
      }).format(amount)
   }

   return (
      <>
         <div className='bg-white rounded-xl shadow-card hover:shadow-card-hover transition-all duration-200 p-6 group'>

            <div className='flex items-start justify-between mb-4'>
               <div className='flex-1'>
                  <h3 className='text-lg font-semibold text-gray-900 mb-1'>
                     {lead.name}
                  </h3>
                  <p className='text-sm text-gray-600'>{lead.company}</p>
               </div>
               <div className='relative'>
                  <button
                     onClick={() => setShowMenu(!showMenu)}
                     className='p-2 text-gray-400 hover:text-gray-600 rounded-lg hover:bg-gray-100 opacity-0 group-hover:opacity-100 transition-opacity'
                  >
                     <MoreVertical className='w-5 h-5' />
                  </button>
                  {showMenu && (
                     <div className='absolute right-0 top-10 bg-white rounded-lg shadow-lg border border-gray-200 py-2 z-10 min-w-[120px]'>
                        <button
                           onClick={() => {
                              setIsEditModalOpen(true)
                              setShowMenu(false)
                           }}
                           className='w-full px-4 py-2 text-left text-sm text-gray-700 hover:bg-gray-100 flex items-center space-x-2'
                        >
                           <Edit className='w-4 h-4' />
                           <span>Edit</span>
                        </button>
                        <button
                           onClick={handleDelete}
                           className='w-full px-4 py-2 text-left text-sm text-red-600 hover:bg-red-50 flex items-center space-x-2'
                        >
                           <Trash2 className='w-4 h-4' />
                           <span>Delete</span>
                        </button>
                     </div>
                  )}
               </div>
            </div>

      
            <div className='mb-4'>
               <span
                  className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold ${
                     statusColors[lead.status]
                  }`}
               >
                  {statusLabels[lead.status]}
               </span>
            </div>

     
            <div className='space-y-3 mb-4'>
               <div className='flex items-center text-sm text-gray-600'>
                  <Mail className='w-4 h-4 mr-3 text-gray-400' />
                  <span className='truncate'>{lead.email}</span>
               </div>
               <div className='flex items-center text-sm text-gray-600'>
                  <Phone className='w-4 h-4 mr-3 text-gray-400' />
                  <span>{lead.phone}</span>
               </div>
               <div className='flex items-center text-sm text-gray-600'>
                  <Building className='w-4 h-4 mr-3 text-gray-400' />
                  <span className='truncate'>{lead.company}</span>
               </div>
            </div>


            <div className='border-t pt-4'>
               <div className='flex items-center justify-between text-sm'>
                  <div className='flex items-center text-gray-600'>
                     <DollarSign className='w-4 h-4 mr-2 text-green-500' />
                     <span className='font-medium'>{formatCurrency(lead.value)}</span>
                  </div>
                  <div className='flex items-center text-gray-500'>
                     <Calendar className='w-4 h-4 mr-2' />
                     <span>{formatDate(lead.createdAt)}</span>
                  </div>
               </div>
            </div>

            {lead.notes && (
               <div className='mt-4 pt-4 border-t'>
                  <p className='text-sm text-gray-600 line-clamp-2'>{lead.notes}</p>
               </div>
            )}
         </div>

      
         <LeadFormModal
            isOpen={isEditModalOpen}
            onClose={() => setIsEditModalOpen(false)}
            onSuccess={() => setIsEditModalOpen(false)}
            lead={lead}
         />
      </>
   )
}
