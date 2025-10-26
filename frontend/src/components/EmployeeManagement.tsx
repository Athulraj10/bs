"use client"

import React, { useState, useEffect } from "react"
import { useEmployees, Employee, EmployeeWithStats } from "@/contexts/EmployeeContext"
import LoadingSpinner from "./LoadingSpinner"
import toast from "react-hot-toast"

const EmployeeManagement: React.FC = () => {
   const {
      employeesWithStats,
      loading,
      fetchEmployeesWithStats,
      createEmployee,
      updateEmployee,
      deleteEmployee,
   } = useEmployees()

   const [isCreateModalOpen, setIsCreateModalOpen] = useState(false)
   const [isEditModalOpen, setIsEditModalOpen] = useState(false)
   const [selectedEmployee, setSelectedEmployee] = useState<Employee | null>(null)
   const [formData, setFormData] = useState<Partial<Employee>>({
      name: "",
      email: "",
      phone: "",
      department: "sales",
      position: "",
      bio: "",
      skills: [],
      targetLeads: 10,
      targetRevenue: 100000,
   })

   useEffect(() => {
      fetchEmployeesWithStats()
   }, [fetchEmployeesWithStats])

   const handleCreateEmployee = async (e: React.FormEvent) => {
      e.preventDefault()
      try {
         await createEmployee(formData)
         setIsCreateModalOpen(false)
         setFormData({
            name: "",
            email: "",
            phone: "",
            department: "sales",
            position: "",
            bio: "",
            skills: [],
            targetLeads: 10,
            targetRevenue: 100000,
         })
      } catch (error) {

      }
   }

   const handleEditEmployee = async (e: React.FormEvent) => {
      e.preventDefault()
      if (!selectedEmployee) return
      try {
         await updateEmployee(selectedEmployee._id, formData)
         setIsEditModalOpen(false)
         setSelectedEmployee(null)
      } catch (error) {
      
      }
   }

   const handleDeleteEmployee = async (employeeId: string) => {
      if (window.confirm("Are you sure you want to delete this employee?")) {
         try {
            await deleteEmployee(employeeId)
         } catch (error) {
         
         }
      }
   }

   const openEditModal = (employee: Employee) => {
      setSelectedEmployee(employee)
      setFormData({
         name: employee.name,
         email: employee.email,
         phone: employee.phone,
         department: employee.department,
         position: employee.position,
         bio: employee.bio || "",
         skills: employee.skills || [],
         targetLeads: employee.targetLeads,
         targetRevenue: employee.targetRevenue,
      })
      setIsEditModalOpen(true)
   }

   const getDepartmentColor = (department: string) => {
      switch (department) {
         case "sales":
            return "bg-blue-100 text-blue-800"
         case "marketing":
            return "bg-green-100 text-green-800"
         case "support":
            return "bg-yellow-100 text-yellow-800"
         case "management":
            return "bg-purple-100 text-purple-800"
         default:
            return "bg-gray-100 text-gray-800"
      }
   }

   const formatCurrency = (amount: number) => {
      return new Intl.NumberFormat("en-US", {
         style: "currency",
         currency: "USD",
      }).format(amount)
   }

   if (loading) {
      return <LoadingSpinner fullScreen text='Loading employees...' />
   }

   return (
      <div className='space-y-6'>
         <div className='flex items-center justify-between'>
            <div>
               <h2 className='text-2xl font-bold text-gray-900'>Employee Management</h2>
               <p className='text-sm text-gray-500'>
                  Manage your team and track their performance
               </p>
            </div>
            <button
               onClick={() => setIsCreateModalOpen(true)}
               className='bg-primary-600 text-white px-6 py-3 rounded-lg hover:bg-primary-700 transition-colors flex items-center space-x-2'
            >
               <span>Add Employee</span>
            </button>
         </div>

        
         <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6'>
            <div className='bg-white rounded-xl shadow-sm border border-gray-200 p-6'>
               <div className='flex items-center'>
                
                  <div className='ml-4'>
                     <p className='text-sm font-medium text-gray-600'>Total Employees</p>
                     <p className='text-2xl font-bold text-gray-900'>
                        {employeesWithStats.length}
                     </p>
                  </div>
               </div>
            </div>

            <div className='bg-white rounded-xl shadow-sm border border-gray-200 p-6'>
               <div className='flex items-center'>
                  
                  <div className='ml-4'>
                     <p className='text-sm font-medium text-gray-600'>Total Leads</p>
                     <p className='text-2xl font-bold text-gray-900'>
                        {employeesWithStats.reduce(
                           (sum, emp) => sum + emp.stats.totalLeads,
                           0
                        )}
                     </p>
                  </div>
               </div>
            </div>

            <div className='bg-white rounded-xl shadow-sm border border-gray-200 p-6'>
               <div className='flex items-center'>
                
                  <div className='ml-4'>
                     <p className='text-sm font-medium text-gray-600'>Closed Won</p>
                     <p className='text-2xl font-bold text-gray-900'>
                        {employeesWithStats.reduce(
                           (sum, emp) => sum + emp.stats.closedWonLeads,
                           0
                        )}
                     </p>
                  </div>
               </div>
            </div>

            <div className='bg-white rounded-xl shadow-sm border border-gray-200 p-6'>
               <div className='flex items-center'>
                  
                  <div className='ml-4'>
                     <p className='text-sm font-medium text-gray-600'>Total Revenue</p>
                     <p className='text-2xl font-bold text-gray-900'>
                        {formatCurrency(
                           employeesWithStats.reduce(
                              (sum, emp) => sum + emp.stats.totalRevenue,
                              0
                           )
                        )}
                     </p>
                  </div>
               </div>
            </div>
         </div>

    
         <div className='bg-white rounded-xl shadow-sm border border-gray-200'>
            <div className='p-6 border-b border-gray-200'>
               <h3 className='text-lg font-semibold text-gray-900'>Team Members</h3>
            </div>
            <div className='divide-y divide-gray-200'>
               {employeesWithStats.map((employee) => (
                  <div
                     key={employee._id}
                     className='p-6 hover:bg-gray-50 transition-colors'
                  >
                     <div className='flex items-center justify-between'>
                        <div className='flex items-center space-x-4'>
                           <div className='w-12 h-12 bg-primary-100 rounded-full flex items-center justify-center'>
                              <span className='text-xl font-semibold text-primary-600'>
                                 {employee.name.charAt(0)}
                              </span>
                           </div>
                           <div>
                              <h4 className='text-lg font-semibold text-gray-900'>
                                 {employee.name}
                              </h4>
                              <p className='text-sm text-gray-600'>{employee.position}</p>
                              <div className='flex items-center space-x-2 mt-1'>
                                 <span
                                    className={`px-2 py-1 rounded-full text-xs font-medium ${getDepartmentColor(
                                       employee.department
                                    )}`}
                                 >
                                    {employee.department}
                                 </span>
                                 <span className='text-xs text-gray-500'>
                                    {employee.email}
                                 </span>
                              </div>
                           </div>
                        </div>
                        <div className='flex items-center space-x-6'>
                           <div className='text-center'>
                              <p className='text-sm text-gray-600'>Leads</p>
                              <p className='text-lg font-semibold text-gray-900'>
                                 {employee.stats.totalLeads}
                              </p>
                              <p className='text-xs text-gray-500'>
                                 Target: {employee.targetLeads}
                              </p>
                           </div>
                           <div className='text-center'>
                              <p className='text-sm text-gray-600'>Revenue</p>
                              <p className='text-lg font-semibold text-gray-900'>
                                 {formatCurrency(employee.stats.totalRevenue)}
                              </p>
                              <p className='text-xs text-gray-500'>
                                 Target: {formatCurrency(employee.targetRevenue)}
                              </p>
                           </div>
                           <div className='text-center'>
                              <p className='text-sm text-gray-600'>Conversion</p>
                              <p className='text-lg font-semibold text-gray-900'>
                                 {employee.stats.conversionRate}%
                              </p>
                              <p className='text-xs text-gray-500'>Rate</p>
                           </div>
                           <div className='flex items-center space-x-2'>
                              <button
                                 onClick={() => openEditModal(employee)}
                                 className='p-2 text-gray-400 hover:text-blue-600 transition-colors'
                              >
                         
                              </button>
                              <button
                                 onClick={() => handleDeleteEmployee(employee._id)}
                                 className='p-2 text-gray-400 hover:text-red-600 transition-colors'
                              >
                                 <span className='text-lg'>🗑️</span>
                              </button>
                           </div>
                        </div>
                     </div>
                  </div>
               ))}
            </div>
         </div>

  
         {isCreateModalOpen && (
            <div className='fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50'>
               <div className='bg-white rounded-2xl shadow-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto'>
                  <div className='flex items-center justify-between p-6 border-b'>
                     <h2 className='text-2xl font-bold text-gray-900'>
                        Add New Employee
                     </h2>
                     <button
                        onClick={() => setIsCreateModalOpen(false)}
                        className='p-2 text-gray-400 hover:text-gray-600 transition-colors'
                     >
                        <span className='text-2xl'>✕</span>
                     </button>
                  </div>
                  <form onSubmit={handleCreateEmployee} className='p-6 space-y-6'>
                     <div className='grid grid-cols-1 md:grid-cols-2 gap-6'>
                        <div>
                           <label className='block text-sm font-medium text-gray-700 mb-2'>
                              Name
                           </label>
                           <input
                              type='text'
                              value={formData.name}
                              onChange={(e) =>
                                 setFormData({ ...formData, name: e.target.value })
                              }
                              className='w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent'
                              required
                           />
                        </div>
                        <div>
                           <label className='block text-sm font-medium text-gray-700 mb-2'>
                              Email
                           </label>
                           <input
                              type='email'
                              value={formData.email}
                              onChange={(e) =>
                                 setFormData({ ...formData, email: e.target.value })
                              }
                              className='w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent'
                              required
                           />
                        </div>
                        <div>
                           <label className='block text-sm font-medium text-gray-700 mb-2'>
                              Phone
                           </label>
                           <input
                              type='tel'
                              value={formData.phone}
                              onChange={(e) =>
                                 setFormData({ ...formData, phone: e.target.value })
                              }
                              className='w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent'
                              required
                           />
                        </div>
                        <div>
                           <label className='block text-sm font-medium text-gray-700 mb-2'>
                              Department
                           </label>
                           <select
                              value={formData.department}
                              onChange={(e) =>
                                 setFormData({
                                    ...formData,
                                    department: e.target.value as any,
                                 })
                              }
                              className='w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent'
                           >
                              <option value='sales'>Sales</option>
                              <option value='marketing'>Marketing</option>
                              <option value='support'>Support</option>
                              <option value='management'>Management</option>
                           </select>
                        </div>
                        <div>
                           <label className='block text-sm font-medium text-gray-700 mb-2'>
                              Position
                           </label>
                           <input
                              type='text'
                              value={formData.position}
                              onChange={(e) =>
                                 setFormData({ ...formData, position: e.target.value })
                              }
                              className='w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent'
                              required
                           />
                        </div>
                        <div>
                           <label className='block text-sm font-medium text-gray-700 mb-2'>
                              Target Leads
                           </label>
                           <input
                              type='number'
                              value={formData.targetLeads}
                              onChange={(e) =>
                                 setFormData({
                                    ...formData,
                                    targetLeads: parseInt(e.target.value),
                                 })
                              }
                              className='w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent'
                              min='1'
                           />
                        </div>
                        <div>
                           <label className='block text-sm font-medium text-gray-700 mb-2'>
                              Target Revenue
                           </label>
                           <input
                              type='number'
                              value={formData.targetRevenue}
                              onChange={(e) =>
                                 setFormData({
                                    ...formData,
                                    targetRevenue: parseInt(e.target.value),
                                 })
                              }
                              className='w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent'
                              min='0'
                           />
                        </div>
                     </div>
                     <div>
                        <label className='block text-sm font-medium text-gray-700 mb-2'>
                           Bio
                        </label>
                        <textarea
                           value={formData.bio}
                           onChange={(e) =>
                              setFormData({ ...formData, bio: e.target.value })
                           }
                           rows={3}
                           className='w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent'
                        />
                     </div>
                     <div className='flex justify-end space-x-4'>
                        <button
                           type='button'
                           onClick={() => setIsCreateModalOpen(false)}
                           className='px-6 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors'
                        >
                           Cancel
                        </button>
                        <button
                           type='submit'
                           className='px-6 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors'
                        >
                           Create Employee
                        </button>
                     </div>
                  </form>
               </div>
            </div>
         )}

      
         {isEditModalOpen && selectedEmployee && (
            <div className='fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50'>
               <div className='bg-white rounded-2xl shadow-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto'>
                  <div className='flex items-center justify-between p-6 border-b'>
                     <h2 className='text-2xl font-bold text-gray-900'>Edit Employee</h2>
                     <button
                        onClick={() => setIsEditModalOpen(false)}
                        className='p-2 text-gray-400 hover:text-gray-600 transition-colors'
                     >
                        <span className='text-2xl'>✕</span>
                     </button>
                  </div>
                  <form onSubmit={handleEditEmployee} className='p-6 space-y-6'>
                     <div className='grid grid-cols-1 md:grid-cols-2 gap-6'>
                        <div>
                           <label className='block text-sm font-medium text-gray-700 mb-2'>
                              Name
                           </label>
                           <input
                              type='text'
                              value={formData.name}
                              onChange={(e) =>
                                 setFormData({ ...formData, name: e.target.value })
                              }
                              className='w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent'
                              required
                           />
                        </div>
                        <div>
                           <label className='block text-sm font-medium text-gray-700 mb-2'>
                              Email
                           </label>
                           <input
                              type='email'
                              value={formData.email}
                              onChange={(e) =>
                                 setFormData({ ...formData, email: e.target.value })
                              }
                              className='w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent'
                              required
                           />
                        </div>
                        <div>
                           <label className='block text-sm font-medium text-gray-700 mb-2'>
                              Phone
                           </label>
                           <input
                              type='tel'
                              value={formData.phone}
                              onChange={(e) =>
                                 setFormData({ ...formData, phone: e.target.value })
                              }
                              className='w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent'
                              required
                           />
                        </div>
                        <div>
                           <label className='block text-sm font-medium text-gray-700 mb-2'>
                              Department
                           </label>
                           <select
                              value={formData.department}
                              onChange={(e) =>
                                 setFormData({
                                    ...formData,
                                    department: e.target.value as any,
                                 })
                              }
                              className='w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent'
                           >
                              <option value='sales'>Sales</option>
                              <option value='marketing'>Marketing</option>
                              <option value='support'>Support</option>
                              <option value='management'>Management</option>
                           </select>
                        </div>
                        <div>
                           <label className='block text-sm font-medium text-gray-700 mb-2'>
                              Position
                           </label>
                           <input
                              type='text'
                              value={formData.position}
                              onChange={(e) =>
                                 setFormData({ ...formData, position: e.target.value })
                              }
                              className='w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent'
                              required
                           />
                        </div>
                        <div>
                           <label className='block text-sm font-medium text-gray-700 mb-2'>
                              Target Leads
                           </label>
                           <input
                              type='number'
                              value={formData.targetLeads}
                              onChange={(e) =>
                                 setFormData({
                                    ...formData,
                                    targetLeads: parseInt(e.target.value),
                                 })
                              }
                              className='w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent'
                              min='1'
                           />
                        </div>
                        <div>
                           <label className='block text-sm font-medium text-gray-700 mb-2'>
                              Target Revenue
                           </label>
                           <input
                              type='number'
                              value={formData.targetRevenue}
                              onChange={(e) =>
                                 setFormData({
                                    ...formData,
                                    targetRevenue: parseInt(e.target.value),
                                 })
                              }
                              className='w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent'
                              min='0'
                           />
                        </div>
                     </div>
                     <div>
                        <label className='block text-sm font-medium text-gray-700 mb-2'>
                           Bio
                        </label>
                        <textarea
                           value={formData.bio}
                           onChange={(e) =>
                              setFormData({ ...formData, bio: e.target.value })
                           }
                           rows={3}
                           className='w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent'
                        />
                     </div>
                     <div className='flex justify-end space-x-4'>
                        <button
                           type='button'
                           onClick={() => setIsEditModalOpen(false)}
                           className='px-6 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors'
                        >
                           Cancel
                        </button>
                        <button
                           type='submit'
                           className='px-6 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors'
                        >
                           Update Employee
                        </button>
                     </div>
                  </form>
               </div>
            </div>
         )}
      </div>
   )
}

export default EmployeeManagement
