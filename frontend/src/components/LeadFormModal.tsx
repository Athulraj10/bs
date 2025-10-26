"use client"

import { useEffect, useState } from "react"
import { useForm } from "react-hook-form"
import { Lead } from "@/contexts/LeadContext"
import { useLeads } from "@/contexts/LeadContext"
import { useEmployees, Employee } from "@/contexts/EmployeeContext"

interface LeadFormModalProps {
   isOpen: boolean
   onClose: () => void
   onSuccess: () => void
   lead?: Lead
}

interface LeadFormData {
   name: string
   email: string
   phone: string
   company: string
   status: Lead["status"]
   source: Lead["source"]
   notes: string
   value: number
   assignedTo: string
   assignedEmployee: string
   lastContactDate: string
   nextFollowUp: string
}

const statusOptions = [
   { value: "new", label: "New" },
   { value: "contacted", label: "Contacted" },
   { value: "qualified", label: "Qualified" },
   { value: "proposal", label: "Proposal" },
   { value: "negotiation", label: "Negotiation" },
   { value: "closed-won", label: "Closed Won" },
   { value: "closed-lost", label: "Closed Lost" },
]

const sourceOptions = [
   { value: "website", label: "Website" },
   { value: "referral", label: "Referral" },
   { value: "social", label: "Social Media" },
   { value: "email", label: "Email" },
   { value: "phone", label: "Phone" },
   { value: "other", label: "Other" },
]

export default function LeadFormModal({
   isOpen,
   onClose,
   onSuccess,
   lead,
}: LeadFormModalProps) {
   const { createLead, updateLead } = useLeads()
   const { employees, fetchEmployees } = useEmployees()
   const isEditing = !!lead

   const {
      register,
      handleSubmit,
      reset,
      formState: { errors, isSubmitting },
   } = useForm<LeadFormData>({
      defaultValues: {
         status: "new",
         source: "website",
         assignedEmployee: "",
      },
   })

   useEffect(() => {
      if (isOpen) {
         fetchEmployees()
      }
   }, [isOpen, fetchEmployees])

   useEffect(() => {
      if (isOpen) {
         if (lead) {
            reset({
               name: lead.name,
               email: lead.email,
               phone: lead.phone,
               company: lead.company,
               status: lead.status,
               source: lead.source,
               notes: lead.notes,
               value: lead.value,
               assignedTo: lead.assignedTo,
               lastContactDate: lead.lastContactDate
                  ? lead.lastContactDate.split("T")[0]
                  : "",
               nextFollowUp: lead.nextFollowUp ? lead.nextFollowUp.split("T")[0] : "",
            })
         } else {
            reset({
               name: "",
               email: "",
               phone: "",
               company: "",
               status: "new",
               source: "website",
               notes: "",
               value: 0,
               assignedTo: "",
               lastContactDate: "",
               nextFollowUp: "",
            })
         }
      }
   }, [isOpen, lead, reset])

   const onSubmit = async (data: LeadFormData) => {
      console.log(data)
      const success = isEditing
         ? await updateLead(lead._id, data)
         : await createLead(data)

      if (success) {
         onSuccess()
      }
   }

   if (!isOpen) return null

   return (
      <div className='fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50'>
         <div className='bg-white rounded-2xl shadow-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto'>
    
            <div className='flex items-center justify-between p-6 border-b'>
               <h2 className='text-2xl font-bold text-gray-900'>
                  {isEditing ? "Edit Lead" : "Add New Lead"}
               </h2>
               <button
                  onClick={onClose}
                  className='p-2 text-gray-400 hover:text-gray-600 rounded-lg hover:bg-gray-100'
               >
                  <span className='text-2xl'>✕</span>
               </button>
            </div>

 
            <form onSubmit={handleSubmit(onSubmit)} className='p-6 space-y-6'>
        
               <div className='grid grid-cols-1 md:grid-cols-2 gap-6'>

                  <div>
                     <label className='block text-sm font-medium text-gray-700 mb-2'>
                        <span className='text-lg mr-2'>User Name</span>
                        Full Name *
                     </label>
                     <input
                        {...register("name", { required: "Name is required" })}
                        type='text'
                        className='w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent'
                        placeholder='Enter full name'
                     />
                     {errors.name && (
                        <p className='mt-1 text-sm text-red-600'>{errors.name.message}</p>
                     )}
                  </div>

                 
                  <div>
                     <label className='block text-sm font-medium text-gray-700 mb-2'>
                        <span className='text-lg mr-2'></span>
                        Email Address *
                     </label>
                     <input
                        {...register("email", {
                           required: "Email is required",
                           pattern: {
                              value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                              message: "Invalid email address",
                           },
                        })}
                        type='email'
                        className='w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent'
                        placeholder='Enter email address'
                     />
                     {errors.email && (
                        <p className='mt-1 text-sm text-red-600'>
                           {errors.email.message}
                        </p>
                     )}
                  </div>

                
                  <div>
                     <label className='block text-sm font-medium text-gray-700 mb-2'>
                        Phone Number
                     </label>
                     <input
                        {...register("phone")}
                        type='tel'
                        className='w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent'
                        placeholder='Enter phone number'
                     />
                  </div>

                  
                  <div>
                     <label className='block text-sm font-medium text-gray-700 mb-2'>
                        Company
                     </label>
                     <input
                        {...register("company")}
                        type='text'
                        className='w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent'
                        placeholder='Enter company name'
                     />
                  </div>
               </div>

               <div className='grid grid-cols-1 md:grid-cols-2 gap-6'>
             
                  <div>
                     <label className='block text-sm font-medium text-gray-700 mb-2'>
                        Status *
                     </label>
                     <select
                        {...register("status", { required: "Status is required" })}
                        className='w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent'
                     >
                        {statusOptions.map((option) => (
                           <option key={option.value} value={option.value}>
                              {option.label}
                           </option>
                        ))}
                     </select>
                     {errors.status && (
                        <p className='mt-1 text-sm text-red-600'>
                           {errors.status.message}
                        </p>
                     )}
                  </div>

         
                  <div>
                     <label className='block text-sm font-medium text-gray-700 mb-2'>
                        Source *
                     </label>
                     <select
                        {...register("source", { required: "Source is required" })}
                        className='w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent'
                     >
                        {sourceOptions.map((option) => (
                           <option key={option.value} value={option.value}>
                              {option.label}
                           </option>
                        ))}
                     </select>
                     {errors.source && (
                        <p className='mt-1 text-sm text-red-600'>
                           {errors.source.message}
                        </p>
                     )}
                  </div>
               </div>

               <div className='grid grid-cols-1 md:grid-cols-2 gap-6'>
   
                  <div>
                     <label className='block text-sm font-medium text-gray-700 mb-2'>
                        Assign to Employee
                     </label>
                     <select
                        {...register("assignedEmployee")}
                        className='w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent'
                     >
                        <option value=''>Select an employee</option>
                        {employees.map((employee) => (
                           <option key={employee._id} value={employee._id}>
                              {employee.name} - {employee.position}
                           </option>
                        ))}
                     </select>
                  </div>

                  <div>
                     <label className='block text-sm font-medium text-gray-700 mb-2'>
                        Lead Value
                     </label>
                     <input
                        {...register("value", { valueAsNumber: true })}
                        type='number'
                        min='0'
                        step='0.01'
                        className='w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent'
                        placeholder='Enter lead value'
                     />
                  </div>
               </div>

            
               <div className='grid grid-cols-1 md:grid-cols-2 gap-6'>
             
                  <div>
                     <label className='block text-sm font-medium text-gray-700 mb-2'>
                        Last Contact Date
                     </label>
                     <input
                        {...register("lastContactDate")}
                        type='date'
                        className='w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent'
                     />
                  </div>

          
                  <div>
                     <label className='block text-sm font-medium text-gray-700 mb-2'>
                        Next Follow Up
                     </label>
                     <input
                        {...register("nextFollowUp")}
                        type='date'
                        className='w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent'
                     />
                  </div>
               </div>

            
               <div>
                  <label className='block text-sm font-medium text-gray-700 mb-2'>
                     Notes
                  </label>
                  <textarea
                     {...register("notes")}
                     rows={4}
                     className='w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent'
                     placeholder='Enter any additional notes...'
                  />
               </div>

               <div className='flex justify-end space-x-4 pt-6 border-t'>
                  <button
                     type='button'
                     onClick={onClose}
                     className='px-6 py-3 text-gray-700 bg-gray-100 rounded-lg hover:bg-gray-200 transition-colors'
                  >
                     Cancel
                  </button>
                  <button
                     type='submit'
                     disabled={isSubmitting}
                     className='px-6 py-3 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center space-x-2'
                  >
                     <span>
                        {isSubmitting
                           ? "Saving..."
                           : isEditing
                           ? "Update Lead"
                           : "Create Lead"}
                     </span>
                  </button>
               </div>
            </form>
         </div>
      </div>
   )
}
