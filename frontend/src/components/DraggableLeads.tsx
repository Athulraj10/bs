"use client"

import React, { useState, useMemo } from "react"
import { useLeads } from "@/contexts/LeadContext"
import { Lead } from "@/contexts/LeadContext"
import { useEmployees } from "@/contexts/EmployeeContext"
import { DragDropContext, Droppable, Draggable, DropResult } from "@hello-pangea/dnd"
import LeadFormModal from "./LeadFormModal"
import LoadingSpinner from "./LoadingSpinner"
import FullScreenCelebration from "./FullScreenCelebration"
import toast from "react-hot-toast"

interface DraggableLeadsProps {
   onEditLead?: (lead: Lead) => void
}

const statusConfig = {
   new: { title: "New Leads", color: "bg-blue-100 border-blue-200" },
   contacted: { title: "Contacted", color: "bg-yellow-100 border-yellow-200" },
   qualified: { title: "Qualified", color: "bg-green-100 border-green-200" },
   proposal: { title: "Proposal", color: "bg-purple-100 border-purple-200" },
   negotiation: { title: "Negotiation", color: "bg-orange-100 border-orange-200" },
   "closed-won": { title: "Closed Won", color: "bg-emerald-100 border-emerald-200" },
   "closed-lost": { title: "Closed Lost", color: "bg-red-100 border-red-200" },
}

export default function DraggableLeads({ onEditLead }: DraggableLeadsProps) {
   const { leads, updateLeadStatus, deleteLead, loading } = useLeads()
   const { employees } = useEmployees()
   const [isEditModalOpen, setIsEditModalOpen] = useState(false)
   const [selectedLead, setSelectedLead] = useState<Lead | null>(null)
   const [isFullScreenOpen, setIsFullScreenOpen] = useState(false)
   const [showCelebration, setShowCelebration] = useState(false)
   const [celebrationData, setCelebrationData] = useState<{
      leadName: string
      employeeName?: string
      leadValue?: number
   } | null>(null)

   const columns = useMemo(() => {
      return Object.entries(statusConfig).map(([status, config]) => ({
         id: status,
         title: config.title,
         color: config.color,
         leads: leads.filter((lead) => lead.status === status),
      }))
   }, [leads])

   const handleDragEnd = async (result: DropResult) => {
      const { destination, source, draggableId } = result

      if (!destination) return

      if (
         destination.droppableId === source.droppableId &&
         destination.index === source.index
      ) {
         return
      }

      const sourceColumn = columns.find((col) => col.id === source.droppableId)
      const destColumn = columns.find((col) => col.id === destination.droppableId)

      if (!sourceColumn || !destColumn) return

      const lead = sourceColumn.leads.find((l) => l._id === draggableId)
      if (!lead) return


      try {
         await updateLeadStatus(lead._id, destination.droppableId as Lead["status"])


         if (destination.droppableId === "closed-won") {
            const employeeName = getEmployeeName((lead as any).assignedEmployee)
            setCelebrationData({
               leadName: lead.name,
               employeeName: employeeName !== "Unassigned" ? employeeName : undefined,
               leadValue: lead.value,
            })
            setShowCelebration(true)
            toast.success(" Congratulations! Lead closed successfully!", {
               duration: 5000,
               style: {
                  background: "#10B981",
                  color: "#fff",
                  fontSize: "16px",
                  fontWeight: "bold",
               },
            })
         } else {
            toast.success("Lead status updated successfully!")
         }
      } catch (error) {
         toast.error("Failed to update lead status")
      }
   }

   const handleEditLead = (lead: Lead) => {
      setSelectedLead(lead)
      setIsEditModalOpen(true)
   }

   const handleViewFullDetails = (lead: Lead) => {
      setSelectedLead(lead)
      setIsFullScreenOpen(true)
   }

   const handleDeleteLead = async (leadId: string) => {
      if (window.confirm("Are you sure you want to delete this lead?")) {
         try {
            await deleteLead(leadId)
            toast.success("Lead deleted successfully!")
         } catch (error) {
            toast.error("Failed to delete lead")
         }
      }
   }

   const formatCurrency = (value: number) => {
      return new Intl.NumberFormat("en-US", {
         style: "currency",
         currency: "USD",
      }).format(value)
   }

   const formatDate = (date: string) => {
      return new Date(date).toLocaleDateString()
   }

   const getEmployeeName = (employeeId: string) => {
      const employee = employees.find((emp) => emp._id === employeeId)
      return employee ? employee.name : "Unassigned"
   }

   if (loading) {
      return <LoadingSpinner text='Loading leads...' />
   }

   return (
      <div className='space-y-6'>
         <div className='flex items-center justify-between'>
            <h2 className='text-2xl font-bold text-gray-900'>Lead Management</h2>
            <p className='text-sm text-gray-500'>
               Drag and drop leads between columns to update their status
            </p>
         </div>


         {showCelebration && celebrationData && (
            <FullScreenCelebration
               isOpen={showCelebration}
               onClose={() => {
                  setShowCelebration(false)
                  setCelebrationData(null)
               }}
               leadName={celebrationData.leadName}
               employeeName={celebrationData.employeeName}
               leadValue={celebrationData.leadValue}
               celebrationType={
                  celebrationData.leadValue && celebrationData.leadValue >= 100000
                     ? "high-value"
                     : celebrationData.leadValue && celebrationData.leadValue >= 50000
                     ? "milestone"
                     : "standard"
               }
            />
         )}

         <DragDropContext onDragEnd={handleDragEnd}>
            <div className='grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4 gap-6'>
               {columns.map((column) => (
                  <div key={column.id} className='space-y-4'>
                     <div className={`p-4 rounded-lg border-2 ${column.color}`}>
                        <div className='flex items-center justify-between'>
                           <h3 className='font-semibold text-gray-900'>{column.title}</h3>
                           <span className='bg-white px-2 py-1 rounded-full text-xs font-medium text-gray-600'>
                              {column.leads.length}
                           </span>
                        </div>
                     </div>

                     <Droppable droppableId={column.id}>
                        {(provided, snapshot) => (
                           <div
                              ref={provided.innerRef}
                              {...provided.droppableProps}
                              className={`min-h-[200px] space-y-3 p-3 rounded-lg transition-colors ${
                                 snapshot.isDraggingOver ? "bg-gray-50" : "bg-gray-25"
                              }`}
                           >
                              {column.leads.map((lead, index) => (
                                 <Draggable
                                    key={lead._id}
                                    draggableId={lead._id}
                                    index={index}
                                 >
                                    {(provided, snapshot) => (
                                       <div
                                          ref={provided.innerRef}
                                          {...provided.draggableProps}
                                          {...provided.dragHandleProps}
                                          className={`bg-white rounded-lg border border-gray-200 p-4 shadow-sm hover:shadow-md transition-all cursor-move ${
                                             snapshot.isDragging
                                                ? "shadow-lg rotate-2"
                                                : ""
                                          }`}
                                          onClick={() => handleViewFullDetails(lead)}
                                       >
                                          <div className='space-y-3'>
                        
                                             <div className='flex items-start justify-between'>
                                                <div className='flex-1'>
                                                   <h4 className='font-semibold text-gray-900 text-sm'>
                                                      {lead.name}
                                                   </h4>
                                                   <p className='text-xs text-gray-500'>
                                                      {lead.company}
                                                   </p>
                                                </div>
                                                <div className='flex items-center space-x-1'>
                                                   <button
                                                      onClick={(e) => {
                                                         e.stopPropagation()
                                                         handleEditLead(lead)
                                                      }}
                                                      className='p-1 text-gray-400 hover:text-blue-600 transition-colors'
                                                   >
                                                      <span className='text-sm'>
                                                         Edit
                                                      </span>
                                                   </button>
                                                   <button
                                                      onClick={(e) => {
                                                         e.stopPropagation()
                                                         handleDeleteLead(lead._id)
                                                      }}
                                                      className='p-1 text-gray-400 hover:text-red-600 transition-colors'
                                                   >
                                                      <span className='text-sm'>
                                                         Delte
                                                      </span>
                                                   </button>
                                                </div>
                                             </div>

                                       
                                             <div className='space-y-2'>
                                                <div className='flex items-center space-x-2 text-xs text-gray-600'>
                                                   <span>email</span>
                                                   <span className='truncate'>
                                                      {lead.email}
                                                   </span>
                                                </div>
                                                <div className='flex items-center space-x-2 text-xs text-gray-600'>
                                                   <span>Call</span>
                                                   <span>{lead.phone}</span>
                                                </div>
                                                {lead.value && (
                                                   <div className='flex items-center space-x-2 text-xs text-gray-600'>
                                                      <span>Amount</span>
                                                      <span className='font-medium text-green-600'>
                                                         {formatCurrency(lead.value)}
                                                      </span>
                                                   </div>
                                                )}
                                             </div>

                                            
                                             <div className='flex items-center justify-between text-xs'>
                                                <span className='px-2 py-1 bg-gray-100 text-gray-600 rounded-full capitalize'>
                                                   {lead.source}
                                                </span>
                                                <div className='flex items-center space-x-1 text-gray-500'>
                                                   <span>Employee</span>
                                                   <span className='text-xs'>
                                                      {getEmployeeName(
                                                         (lead as any).assignedEmployee
                                                      )}
                                                   </span>
                                                </div>
                                             </div>

                                   
                                             {lead.nextFollowUp && (
                                                <div className='flex items-center space-x-1 text-gray-500 text-xs'>
                                                   <span>Date</span>
                                                   <span>
                                                      {formatDate(lead.nextFollowUp)}
                                                   </span>
                                                </div>
                                             )}

                                             {lead.notes && (
                                                <p className='text-xs text-gray-600 line-clamp-2'>
                                                   {lead.notes}
                                                </p>
                                             )}
                                          </div>
                                       </div>
                                    )}
                                 </Draggable>
                              ))}
                              {provided.placeholder}
                           </div>
                        )}
                     </Droppable>
                  </div>
               ))}
            </div>
         </DragDropContext>

         {isEditModalOpen && selectedLead && (
            <LeadFormModal
               isOpen={isEditModalOpen}
               onClose={() => {
                  setIsEditModalOpen(false)
                  setSelectedLead(null)
               }}
               lead={selectedLead}
               onSuccess={() => {
                  setIsEditModalOpen(false)
                  setSelectedLead(null)
               }}
            />
         )}


         {isFullScreenOpen && selectedLead && (
            <div className='fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50'>
               <div className='bg-white rounded-2xl shadow-2xl w-full max-w-4xl max-h-[90vh] overflow-y-auto'>
             
                  <div className='flex items-center justify-between p-6 border-b'>
                     <h2 className='text-3xl font-bold text-gray-900'>Lead Details</h2>
                     <button
                        onClick={() => {
                           setIsFullScreenOpen(false)
                           setSelectedLead(null)
                        }}
                        className='p-2 text-gray-400 hover:text-gray-600 transition-colors'
                     >
                        <span className='text-2xl'>✕</span>
                     </button>
                  </div>


                  <div className='p-6 space-y-6'>
               
                     <div className='flex items-start justify-between'>
                        <div>
                           <h3 className='text-2xl font-bold text-gray-900'>
                              {selectedLead.name}
                           </h3>
                           <p className='text-lg text-gray-600'>{selectedLead.company}</p>
                           <div className='mt-2'>
                              <span
                                 className={`px-3 py-1 rounded-full text-sm font-medium ${
                                    selectedLead.status === "closed-won"
                                       ? "bg-green-100 text-green-800"
                                       : selectedLead.status === "closed-lost"
                                       ? "bg-red-100 text-red-800"
                                       : selectedLead.status === "new"
                                       ? "bg-blue-100 text-blue-800"
                                       : selectedLead.status === "contacted"
                                       ? "bg-yellow-100 text-yellow-800"
                                       : selectedLead.status === "qualified"
                                       ? "bg-green-100 text-green-800"
                                       : selectedLead.status === "proposal"
                                       ? "bg-purple-100 text-purple-800"
                                       : "bg-orange-100 text-orange-800"
                                 }`}
                              >
                                 {
                                    statusConfig[
                                       selectedLead.status as keyof typeof statusConfig
                                    ]?.title
                                 }
                              </span>
                           </div>
                        </div>
                        <div className='flex space-x-2'>
                           <button
                              onClick={() => {
                                 setIsFullScreenOpen(false)
                                 handleEditLead(selectedLead)
                              }}
                              className='px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors'
                           >
                              Edit Lead
                           </button>
                           <button
                              onClick={() => {
                                 setIsFullScreenOpen(false)
                                 handleDeleteLead(selectedLead._id)
                              }}
                              className='px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors'
                           >
                              <span className='mr-2'>🗑️</span>
                              Delete Lead
                           </button>
                        </div>
                     </div>

                  
                     <div className='grid grid-cols-1 md:grid-cols-2 gap-6'>
                        <div className='space-y-4'>
                           <h4 className='text-lg font-semibold text-gray-900'>
                              Contact Information
                           </h4>
                           <div className='space-y-3'>
                              <div className='flex items-center space-x-3'>
                             
                                 <div>
                                    <p className='text-sm text-gray-500'>Email</p>
                                    <p className='font-medium'>{selectedLead.email}</p>
                                 </div>
                              </div>
                              <div className='flex items-center space-x-3'>
                               
                                 <div>
                                    <p className='text-sm text-gray-500'>Phone</p>
                                    <p className='font-medium'>{selectedLead.phone}</p>
                                 </div>
                              </div>
                              <div className='flex items-center space-x-3'>
                                
                                 <div>
                                    <p className='text-sm text-gray-500'>Company</p>
                                    <p className='font-medium'>
                                       {selectedLead.company || "Not specified"}
                                    </p>
                                 </div>
                              </div>
                           </div>
                        </div>

                        <div className='space-y-4'>
                           <h4 className='text-lg font-semibold text-gray-900'>
                              Lead Information
                           </h4>
                           <div className='space-y-3'>
                              <div className='flex items-center space-x-3'>
                               
                                 <div>
                                    <p className='text-sm text-gray-500'>Value</p>
                                    <p className='font-medium text-green-600'>
                                       {selectedLead.value
                                          ? formatCurrency(selectedLead.value)
                                          : "Not specified"}
                                    </p>
                                 </div>
                              </div>
                              <div className='flex items-center space-x-3'>
                               
                                 <div>
                                    <p className='text-sm text-gray-500'>Source</p>
                                    <p className='font-medium capitalize'>
                                       {selectedLead.source}
                                    </p>
                                 </div>
                              </div>
                              <div className='flex items-center space-x-3'>
                                
                                 <div>
                                    <p className='text-sm text-gray-500'>Created</p>
                                    <p className='font-medium'>
                                       {formatDate(selectedLead.createdAt)}
                                    </p>
                                 </div>
                              </div>
                           </div>
                        </div>
                     </div>

            
                     {selectedLead.notes && (
                        <div className='space-y-4'>
                           <h4 className='text-lg font-semibold text-gray-900'>Notes</h4>
                           <div className='bg-gray-50 p-4 rounded-lg'>
                              <p className='text-gray-700'>{selectedLead.notes}</p>
                           </div>
                        </div>
                     )}

               
                     {(selectedLead.lastContactDate || selectedLead.nextFollowUp) && (
                        <div className='space-y-4'>
                           <h4 className='text-lg font-semibold text-gray-900'>
                              Follow-up Information
                           </h4>
                           <div className='grid grid-cols-1 md:grid-cols-2 gap-4'>
                              {selectedLead.lastContactDate && (
                                 <div className='flex items-center space-x-3'>
                                    <span className='text-2xl'>📞</span>
                                    <div>
                                       <p className='text-sm text-gray-500'>
                                          Last Contact
                                       </p>
                                       <p className='font-medium'>
                                          {formatDate(selectedLead.lastContactDate)}
                                       </p>
                                    </div>
                                 </div>
                              )}
                              {selectedLead.nextFollowUp && (
                                 <div className='flex items-center space-x-3'>
                         
                                    <div>
                                       <p className='text-sm text-gray-500'>
                                          Next Follow-up
                                       </p>
                                       <p className='font-medium'>
                                          {formatDate(selectedLead.nextFollowUp)}
                                       </p>
                                    </div>
                                 </div>
                              )}
                           </div>
                        </div>
                     )}
                  </div>
               </div>
            </div>
         )}
      </div>
   )
}
