"use client"

import React, { createContext, useContext, useState, useCallback } from "react"
import api from "@/lib/api"
import toast from "react-hot-toast"

export interface Lead {
   _id: string
   name: string
   email: string
   phone: string
   company: string
   status:
      | "new"
      | "contacted"
      | "qualified"
      | "proposal"
      | "negotiation"
      | "closed-won"
      | "closed-lost"
   source: "website" | "referral" | "social" | "email" | "phone" | "other"
   notes: string
   value: number
   assignedTo: string
   assignedEmployee?: string
   lastContactDate: string
   nextFollowUp: string
   createdAt: string
   updatedAt: string
}

interface LeadContextType {
   leads: Lead[]
   loading: boolean
   fetchLeads: () => Promise<void>
   createLead: (leadData: Partial<Lead>) => Promise<boolean>
   updateLead: (id: string, leadData: Partial<Lead>) => Promise<boolean>
   updateLeadStatus: (id: string, status: Lead["status"]) => Promise<boolean>
   deleteLead: (id: string) => Promise<boolean>
   getLeadsByStatus: (status: Lead["status"]) => Lead[]
   getLeadStats: () => {
      total: number
      new: number
      contacted: number
      qualified: number
      proposal: number
      negotiation: number
      "closed-won": number
      "closed-lost": number
   }
}

const LeadContext = createContext<LeadContextType | undefined>(undefined)

export const useLeads = () => {
   const context = useContext(LeadContext)
   if (context === undefined) {
      throw new Error("useLeads must be used within a LeadProvider")
   }
   return context
}

export const LeadProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
   const [leads, setLeads] = useState<Lead[]>([])
   const [loading, setLoading] = useState(false)

   const fetchLeads = useCallback(async () => {
      setLoading(true)
      try {
         const response = await api.get("/api/leads")
         setLeads(response.data.data)
      } catch (error: unknown) {
         toast.error((error as any).message || "Failed to fetch leads")
      } finally {
         setLoading(false)
      }
   }, [])

   const createLead = useCallback(async (leadData: Partial<Lead>): Promise<boolean> => {
      try {
         const response = await api.post("/api/leads", leadData)
         setLeads((prevLeads) => [...prevLeads, response.data.data])
         toast.success("Lead created successfully!")
         return true
      } catch (error: unknown) {
         toast.error((error as any).message || "Failed to create lead")
         return false
      }
   }, [])

   const updateLead = useCallback(
      async (id: string, leadData: Partial<Lead>): Promise<boolean> => {
         try {
            const response = await api.put(`/api/leads/${id}`, leadData)
            setLeads((prevLeads) =>
               prevLeads.map((lead) => (lead._id === id ? response.data.data : lead))
            )
            toast.success("Lead updated successfully!")
            return true
         } catch (error: unknown) {
            toast.error((error as any).message || "Failed to update lead")
            return false
         }
      },
      []
   )

   const updateLeadStatus = useCallback(
      async (id: string, status: Lead["status"]): Promise<boolean> => {
         try {
            const response = await api.patch(`/api/leads/${id}/status`, { status })
            setLeads((prevLeads) =>
               prevLeads.map((lead) => (lead._id === id ? response.data.data : lead))
            )
            return true
         } catch (error: unknown) {
            toast.error((error as any).message || "Failed to update lead status")
            return false
         }
      },
      []
   )

   const deleteLead = useCallback(async (id: string): Promise<boolean> => {
      try {
         await api.delete(`/api/leads/${id}`)
         setLeads((prevLeads) => prevLeads.filter((lead) => lead._id !== id))
         toast.success("Lead deleted successfully!")
         return true
      } catch (error: unknown) {
         toast.error((error as any).message || "Failed to delete lead")
         return false
      }
   }, [])

   const getLeadsByStatus = useCallback(
      (status: Lead["status"]): Lead[] => {
         return leads.filter((lead) => lead.status === status)
      },
      [leads]
   )

   const getLeadStats = useCallback(() => {
      const stats = {
         total: leads.length,
         new: 0,
         contacted: 0,
         qualified: 0,
         proposal: 0,
         negotiation: 0,
         "closed-won": 0,
         "closed-lost": 0,
      }

      leads?.forEach((lead) => {
         stats[lead.status]++
      })

      return stats
   }, [leads])

   const value = {
      leads,
      loading,
      fetchLeads,
      createLead,
      updateLead,
      updateLeadStatus,
      deleteLead,
      getLeadsByStatus,
      getLeadStats,
   }

   return <LeadContext.Provider value={value}>{children}</LeadContext.Provider>
}
