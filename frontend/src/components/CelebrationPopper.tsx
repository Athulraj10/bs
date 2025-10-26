"use client"

import React, { useState, useRef, useEffect } from "react"
import {
   useFloating,
   autoUpdate,
   offset,
   flip,
   shift,
   useDismiss,
   useRole,
   useInteractions,
} from "@floating-ui/react"

interface CelebrationPopperProps {
   isOpen: boolean
   onClose: () => void
   leadName: string
   employeeName?: string
   leadValue?: number
   celebrationType?: "standard" | "high-value" | "milestone"
}

const CelebrationPopper: React.FC<CelebrationPopperProps> = ({
   isOpen,
   onClose,
   leadName,
   employeeName,
   leadValue = 0,
   celebrationType = "standard",
}) => {
   const [showPopper, setShowPopper] = useState(false)
   const triggerRef = useRef<HTMLDivElement>(null)

   const { refs, floatingStyles, context } = useFloating({
      open: showPopper,
      onOpenChange: setShowPopper,
      middleware: [offset(10), flip(), shift()],
      whileElementsMounted: autoUpdate,
   })

   const dismiss = useDismiss(context)
   const role = useRole(context, { role: "tooltip" })

   const { getFloatingProps } = useInteractions([dismiss, role])

   useEffect(() => {
      if (isOpen) {
         setShowPopper(true)
         const timer = setTimeout(() => {
            setShowPopper(false)
            setTimeout(onClose, 300) 
         }, 5000) 
         return () => clearTimeout(timer)
      }
   }, [isOpen, onClose])

   const formatCurrency = (amount: number) => {
      return new Intl.NumberFormat("en-US", {
         style: "currency",
         currency: "USD",
      }).format(amount)
   }

   const getCelebrationConfig = () => {
      if (leadValue >= 100000) {
         return {
            type: "high-value",
            gradient: "from-purple-500 to-pink-600",
            title: "Mega Deal Closed!",
            subtitle: "Outstanding performance!",
            icons: ["💎", "🏆", "💰", "⭐"],
            bgPattern: "bg-gradient-to-br from-purple-500/20 to-pink-600/20",
         }
      } else if (leadValue >= 50000) {
         return {
            type: "milestone",
            gradient: "from-blue-500 to-cyan-600",
            title: "Big Deal Closed!",
            subtitle: "Excellent work!",
            icons: ["🎯", "🏆", "💰", "🚀"],
            bgPattern: "bg-gradient-to-br from-blue-500/20 to-cyan-600/20",
         }
      } else {
         return {
            type: "standard",
            gradient: "from-green-500 to-emerald-600",
            title: "Deal Closed!",
            subtitle: "Great job!",
            icons: ["🎉", "🏆", "💰", "⭐"],
            bgPattern: "bg-gradient-to-br from-green-500/20 to-emerald-600/20",
         }
      }
   }

   const config = getCelebrationConfig()

   if (!isOpen) return null

   return (
      <>
         <div
            ref={triggerRef}
            className='fixed top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-0 h-0 pointer-events-none'
         />

         {showPopper && (
            <div
               ref={refs.setFloating}
               style={floatingStyles}
               {...getFloatingProps()}
               className='z-50 animate-in fade-in-0 zoom-in-95 duration-500'
            >
               <div
                  className={`bg-gradient-to-r ${config.gradient} rounded-3xl shadow-2xl p-6 max-w-md border-2 border-white/20 backdrop-blur-sm relative overflow-hidden`}
               >
                  <div className={`absolute inset-0 ${config.bgPattern} opacity-50`} />

                  <div className='relative z-10'>
            
                     <div className='text-center mb-4'>
                        <div className='text-5xl mb-3 animate-bounce'>
                           {config.icons[0]}
                        </div>
                        <h3 className='text-2xl font-bold text-white mb-1'>
                           {config.title}
                        </h3>
                        <p className='text-white/90 text-sm'>{config.subtitle}</p>
                     </div>

             
                     <div className='bg-white/15 rounded-xl p-4 mb-4 backdrop-blur-sm border border-white/20'>
                        <div className='space-y-3'>
                           <div className='flex items-center justify-between'>
                              <span className='text-white/80 text-sm font-medium'>
                                 Lead:
                              </span>
                              <span className='text-white font-bold text-sm truncate ml-2'>
                                 {leadName}
                              </span>
                           </div>

                           {employeeName && (
                              <div className='flex items-center justify-between'>
                                 <span className='text-white/80 text-sm font-medium'>
                                    Assigned to:
                                 </span>
                                 <span className='text-white font-semibold text-sm'>
                                    {employeeName}
                                 </span>
                              </div>
                           )}

                           {leadValue > 0 && (
                              <div className='flex items-center justify-between'>
                                 <span className='text-white/80 text-sm font-medium'>
                                    Value:
                                 </span>
                                 <span className='text-white font-bold text-xl'>
                                    {formatCurrency(leadValue)}
                                 </span>
                              </div>
                           )}
                        </div>
                     </div>

                
                     <div className='text-center mb-4'>
                        <p className='text-white/90 text-sm mb-3'>
                           This lead has been successfully moved to "Closed Won"
                        </p>

                 
                        <div className='flex justify-center space-x-3'>
                           {config.icons.map((icon, index) => (
                              <div
                                 key={index}
                                 className={`text-3xl animate-bounce`}
                                 style={{ animationDelay: `${index * 100}ms` }}
                              >
                                 {icon}
                              </div>
                           ))}
                        </div>
                     </div>

                
                     {leadValue >= 100000 && (
                        <div className='bg-yellow-400/20 border border-yellow-400/30 rounded-lg p-3 mb-4'>
                           <div className='flex items-center justify-center space-x-2'>
                              <span className='text-2xl'>💎</span>
                              <span className='text-yellow-200 font-bold text-sm'>
                                 HIGH VALUE DEAL
                              </span>
                              <span className='text-2xl'>💎</span>
                           </div>
                        </div>
                     )}

          
                     <div className='w-full bg-white/20 rounded-full h-2 mb-4'>
                        <div
                           className='bg-white h-2 rounded-full animate-pulse'
                           style={{ width: "100%" }}
                        />
                     </div>
                  </div>

      
                  <button
                     onClick={() => {
                        setShowPopper(false)
                        onClose()
                     }}
                     className='absolute top-3 right-3 text-white/70 hover:text-white transition-colors z-20'
                  >
                     <span className='text-xl'>✕</span>
                  </button>

           
                  <div className='absolute top-2 left-2 text-white/30 text-2xl animate-pulse'>
                     ✨
                  </div>
                  <div className='absolute bottom-2 right-2 text-white/30 text-2xl animate-pulse delay-1000'>
                     ✨
                  </div>
                  <div className='absolute top-1/2 left-1 text-white/20 text-xl animate-bounce delay-500'>
                     🌟
                  </div>
                  <div className='absolute top-1/2 right-1 text-white/20 text-xl animate-bounce delay-700'>
                     🌟
                  </div>
               </div>
            </div>
         )}


         {showPopper && (
            <div className='fixed inset-0 bg-black/30 backdrop-blur-sm z-40' />
         )}
      </>
   )
}

export default CelebrationPopper
