"use client"

import { useEffect } from "react"
import { useLeads } from "@/contexts/LeadContext"
import Navbar from "@/components/Navbar"
import LoadingSpinner from "@/components/LoadingSpinner"
import {
   Users,
   TrendingUp,
   DollarSign,
   Calendar,
   BarChart3,
   PieChart,
   Activity,
} from "lucide-react"

export default function AnalyticsPage() {
   const { leads, loading, fetchLeads, getLeadStats } = useLeads()

   useEffect(() => {
      fetchLeads()
   }, [fetchLeads])

   const stats = getLeadStats()

   const totalValue = leads.reduce((sum, lead) => sum + (lead.value || 0), 0)
   const avgValue = leads.length > 0 ? totalValue / leads.length : 0

   const conversionRate = stats.total > 0 ? (stats["closed-won"] / stats.total) * 100 : 0

   if (loading) {
      return <LoadingSpinner fullScreen text='Loading analytics...' />
   }

   return (
      <div className='min-h-screen bg-gray-50'>
     
         <Navbar currentPage='analytics' />

         <div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8'>
          
            <div className='mb-8'>
               <h1 className='text-3xl font-bold text-gray-900'>Analytics Dashboard</h1>
               <p className='text-gray-600 mt-2'>
                  Track your lead performance and conversion metrics
               </p>
            </div>

            <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8'>
               <div className='bg-white rounded-xl shadow-sm border border-gray-200 p-6'>
                  <div className='flex items-center'>
                     <div className='p-2 bg-blue-100 rounded-lg'>
                        <Users className='w-6 h-6 text-blue-600' />
                     </div>
                     <div className='ml-4'>
                        <p className='text-sm font-medium text-gray-600'>Total Leads</p>
                        <p className='text-2xl font-bold text-gray-900'>{stats.total}</p>
                     </div>
                  </div>
               </div>

               <div className='bg-white rounded-xl shadow-sm border border-gray-200 p-6'>
                  <div className='flex items-center'>
                     <div className='p-2 bg-green-100 rounded-lg'>
                        <TrendingUp className='w-6 h-6 text-green-600' />
                     </div>
                     <div className='ml-4'>
                        <p className='text-sm font-medium text-gray-600'>
                           Conversion Rate
                        </p>
                        <p className='text-2xl font-bold text-gray-900'>
                           {conversionRate.toFixed(1)}%
                        </p>
                     </div>
                  </div>
               </div>

               <div className='bg-white rounded-xl shadow-sm border border-gray-200 p-6'>
                  <div className='flex items-center'>
                     <div className='p-2 bg-purple-100 rounded-lg'>
                        <DollarSign className='w-6 h-6 text-purple-600' />
                     </div>
                     <div className='ml-4'>
                        <p className='text-sm font-medium text-gray-600'>Total Value</p>
                        <p className='text-2xl font-bold text-gray-900'>
                           ${totalValue.toLocaleString()}
                        </p>
                     </div>
                  </div>
               </div>

               <div className='bg-white rounded-xl shadow-sm border border-gray-200 p-6'>
                  <div className='flex items-center'>
                     <div className='p-2 bg-yellow-100 rounded-lg'>
                        <Activity className='w-6 h-6 text-yellow-600' />
                     </div>
                     <div className='ml-4'>
                        <p className='text-sm font-medium text-gray-600'>Avg Deal Size</p>
                        <p className='text-2xl font-bold text-gray-900'>
                           ${avgValue.toLocaleString()}
                        </p>
                     </div>
                  </div>
               </div>
            </div>

            <div className='grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8'>
               <div className='bg-white rounded-xl shadow-sm border border-gray-200 p-6'>
                  <div className='flex items-center mb-4'>
                     <PieChart className='w-5 h-5 text-gray-600 mr-2' />
                     <h3 className='text-lg font-semibold text-gray-900'>
                        Lead Status Distribution
                     </h3>
                  </div>
                  <div className='space-y-3'>
                     {Object.entries(stats).map(([status, count]) => {
                        if (status === "total") return null
                        const percentage =
                           stats.total > 0 ? (count / stats.total) * 100 : 0
                        return (
                           <div
                              key={status}
                              className='flex items-center justify-between'
                           >
                              <div className='flex items-center'>
                                 <div
                                    className={`w-3 h-3 rounded-full mr-3 ${
                                       status === "new"
                                          ? "bg-blue-500"
                                          : status === "contacted"
                                          ? "bg-yellow-500"
                                          : status === "qualified"
                                          ? "bg-green-500"
                                          : status === "proposal"
                                          ? "bg-purple-500"
                                          : status === "negotiation"
                                          ? "bg-orange-500"
                                          : status === "closed-won"
                                          ? "bg-emerald-500"
                                          : "bg-red-500"
                                    }`}
                                 />
                                 <span className='text-sm font-medium text-gray-700 capitalize'>
                                    {status.replace("-", " ")}
                                 </span>
                              </div>
                              <div className='flex items-center space-x-2'>
                                 <span className='text-sm text-gray-600'>{count}</span>
                                 <span className='text-xs text-gray-500'>
                                    ({percentage.toFixed(1)}%)
                                 </span>
                              </div>
                           </div>
                        )
                     })}
                  </div>
               </div>

               <div className='bg-white rounded-xl shadow-sm border border-gray-200 p-6'>
                  <div className='flex items-center mb-4'>
                     <BarChart3 className='w-5 h-5 text-gray-600 mr-2' />
                     <h3 className='text-lg font-semibold text-gray-900'>
                        Performance Overview
                     </h3>
                  </div>
                  <div className='space-y-4'>
                     <div className='flex justify-between items-center'>
                        <span className='text-sm text-gray-600'>Qualified Leads</span>
                        <span className='text-sm font-semibold text-gray-900'>
                           {stats.qualified}
                        </span>
                     </div>
                     <div className='flex justify-between items-center'>
                        <span className='text-sm text-gray-600'>Closed Won</span>
                        <span className='text-sm font-semibold text-gray-900'>
                           {stats["closed-won"]}
                        </span>
                     </div>
                     <div className='flex justify-between items-center'>
                        <span className='text-sm text-gray-600'>Closed Lost</span>
                        <span className='text-sm font-semibold text-gray-900'>
                           {stats["closed-lost"]}
                        </span>
                     </div>
                     <div className='flex justify-between items-center'>
                        <span className='text-sm text-gray-600'>Win Rate</span>
                        <span className='text-sm font-semibold text-gray-900'>
                           {stats["closed-won"] + stats["closed-lost"] > 0
                              ? (
                                   (stats["closed-won"] /
                                      (stats["closed-won"] + stats["closed-lost"])) *
                                   100
                                ).toFixed(1)
                              : 0}
                           %
                        </span>
                     </div>
                  </div>
               </div>
            </div>

            <div className='bg-white rounded-xl shadow-sm border border-gray-200 p-6'>
               <div className='flex items-center mb-4'>
                  <Calendar className='w-5 h-5 text-gray-600 mr-2' />
                  <h3 className='text-lg font-semibold text-gray-900'>Recent Activity</h3>
               </div>
               {loading ? (
                  <LoadingSpinner text='Loading activity...' />
               ) : leads.length > 0 ? (
                  <div className='space-y-3'>
                     {leads
                        .sort(
                           (a, b) =>
                              new Date(b.updatedAt).getTime() -
                              new Date(a.updatedAt).getTime()
                        )
                        .slice(0, 5)
                        .map((lead) => (
                           <div
                              key={lead._id}
                              className='flex items-center justify-between p-3 bg-gray-50 rounded-lg'
                           >
                              <div>
                                 <p className='text-sm font-medium text-gray-900'>
                                    {lead.name}
                                 </p>
                                 <p className='text-xs text-gray-500'>{lead.company}</p>
                              </div>
                              <div className='text-right'>
                                 <span
                                    className={`inline-flex px-2 py-1 text-xs font-medium rounded-full ${
                                       lead.status === "new"
                                          ? "bg-blue-100 text-blue-800"
                                          : lead.status === "contacted"
                                          ? "bg-yellow-100 text-yellow-800"
                                          : lead.status === "qualified"
                                          ? "bg-green-100 text-green-800"
                                          : lead.status === "proposal"
                                          ? "bg-purple-100 text-purple-800"
                                          : lead.status === "negotiation"
                                          ? "bg-orange-100 text-orange-800"
                                          : lead.status === "closed-won"
                                          ? "bg-emerald-100 text-emerald-800"
                                          : "bg-red-100 text-red-800"
                                    }`}
                                 >
                                    {lead.status.replace("-", " ")}
                                 </span>
                                 <p className='text-xs text-gray-500 mt-1'>
                                    {new Date(lead.updatedAt).toLocaleDateString()}
                                 </p>
                              </div>
                           </div>
                        ))}
                  </div>
               ) : (
                  <div className='text-center py-8'>
                     <p className='text-gray-500'>No leads found</p>
                  </div>
               )}
            </div>
         </div>
      </div>
   )
}
