"use client"

import React, { createContext, useContext, useState, useCallback } from "react"
import api from "@/lib/api"
import toast from "react-hot-toast"

export interface Employee {
   _id: string
   name: string
   email: string
   phone: string
   department: "sales" | "marketing" | "support" | "management"
   position: string
   hireDate: string
   isActive: boolean
   avatar?: string
   bio?: string
   skills?: string[]
   targetLeads: number
   targetRevenue: number
   createdAt: string
   updatedAt: string
}

export interface EmployeeStats {
   totalLeads: number
   newLeads: number
   contactedLeads: number
   qualifiedLeads: number
   proposalLeads: number
   negotiationLeads: number
   closedWonLeads: number
   closedLostLeads: number
   totalRevenue: number
   conversionRate: string
   targetProgress: {
      leads: number
      targetLeads: number
      percentage: string
   }
   revenueProgress: {
      revenue: number
      targetRevenue: number
      percentage: string
   }
}

export interface EmployeeWithStats extends Employee {
   stats: EmployeeStats
}

interface EmployeeContextType {
   employees: Employee[]
   employeesWithStats: EmployeeWithStats[]
   loading: boolean
   fetchEmployees: () => Promise<void>
   fetchEmployeesWithStats: () => Promise<void>
   getEmployeeById: (id: string) => Promise<Employee>
   getEmployeeStats: (id: string) => Promise<EmployeeStats>
   createEmployee: (employeeData: Partial<Employee>) => Promise<Employee>
   updateEmployee: (id: string, employeeData: Partial<Employee>) => Promise<Employee>
   deleteEmployee: (id: string) => Promise<void>
   assignLeadToEmployee: (leadId: string, employeeId: string) => Promise<void>
}

const EmployeeContext = createContext<EmployeeContextType | undefined>(undefined)

export const useEmployees = () => {
   const context = useContext(EmployeeContext)
   if (!context) {
      throw new Error("useEmployees must be used within an EmployeeProvider")
   }
   return context
}

export const EmployeeProvider: React.FC<{ children: React.ReactNode }> = ({
   children,
}) => {
   const [employees, setEmployees] = useState<Employee[]>([])
   const [employeesWithStats, setEmployeesWithStats] = useState<EmployeeWithStats[]>([])
   const [loading, setLoading] = useState(false)

   const fetchEmployees = useCallback(async () => {
      setLoading(true)
      try {
         const response = await api.get("/api/employees")
         setEmployees(response.data.data)
      } catch (error: unknown) {
         toast.error((error as any).message || "Failed to fetch employees")
      } finally {
         setLoading(false)
      }
   }, [])

   const fetchEmployeesWithStats = useCallback(async () => {
      setLoading(true)
      try {
         const response = await api.get("/api/employees/stats")
         setEmployeesWithStats(response.data.data)
      } catch (error: unknown) {
         toast.error((error as any).message || "Failed to fetch employees with stats")
      } finally {
         setLoading(false)
      }
   }, [])

   const getEmployeeById = useCallback(async (id: string): Promise<Employee> => {
      try {
         const response = await api.get(`/api/employees/${id}`)
         return response.data.data
      } catch (error: unknown) {
         toast.error((error as any).message || "Failed to fetch employee")
         throw error
      }
   }, [])

   const getEmployeeStats = useCallback(async (id: string): Promise<EmployeeStats> => {
      try {
         const response = await api.get(`/api/employees/${id}/stats`)
         return response.data.data
      } catch (error: unknown) {
         toast.error((error as any).message || "Failed to fetch employee stats")
         throw error
      }
   }, [])

   const createEmployee = useCallback(
      async (employeeData: Partial<Employee>): Promise<Employee> => {
         try {
            const response = await api.post("/api/employees", employeeData)
            const newEmployee = response.data.data
            setEmployees((prevEmployees) => [...prevEmployees, newEmployee])
            toast.success("Employee created successfully!")
            return newEmployee
         } catch (error: unknown) {
            toast.error((error as any).message || "Failed to create employee")
            throw error
         }
      },
      []
   )

   const updateEmployee = useCallback(
      async (id: string, employeeData: Partial<Employee>): Promise<Employee> => {
         try {
            const response = await api.put(`/api/employees/${id}`, employeeData)
            const updatedEmployee = response.data.data
            setEmployees((prevEmployees) =>
               prevEmployees.map((emp) => (emp._id === id ? updatedEmployee : emp))
            )
            toast.success("Employee updated successfully!")
            return updatedEmployee
         } catch (error: unknown) {
            toast.error((error as any).message || "Failed to update employee")
            throw error
         }
      },
      []
   )

   const deleteEmployee = useCallback(async (id: string): Promise<void> => {
      try {
         await api.delete(`/api/employees/${id}`)
         setEmployees((prevEmployees) => prevEmployees.filter((emp) => emp._id !== id))
         toast.success("Employee deleted successfully!")
      } catch (error: unknown) {
         toast.error((error as any).message || "Failed to delete employee")
         throw error
      }
   }, [])

   const assignLeadToEmployee = useCallback(
      async (leadId: string, employeeId: string): Promise<void> => {
         try {
            await api.post("/api/employees/assign-lead", { leadId, employeeId })
            toast.success("Lead assigned to employee successfully!")
         } catch (error: unknown) {
            toast.error((error as any).message || "Failed to assign lead to employee")
            throw error
         }
      },
      []
   )

   const value: EmployeeContextType = {
      employees,
      employeesWithStats,
      loading,
      fetchEmployees,
      fetchEmployeesWithStats,
      getEmployeeById,
      getEmployeeStats,
      createEmployee,
      updateEmployee,
      deleteEmployee,
      assignLeadToEmployee,
   }

   return <EmployeeContext.Provider value={value}>{children}</EmployeeContext.Provider>
}
