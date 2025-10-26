"use client"

import React, { useState, useEffect } from "react"

interface FullScreenCelebrationProps {
   isOpen: boolean
   onClose: () => void
   leadName: string
   employeeName?: string
   leadValue?: number
   celebrationType?: "standard" | "high-value" | "milestone"
}

const FullScreenCelebration: React.FC<FullScreenCelebrationProps> = ({
   isOpen,
   onClose,
   leadName,
   employeeName,
   leadValue = 0,
   celebrationType = "standard",
}) => {
   const [showCelebration, setShowCelebration] = useState(false)
   const [animationPhase, setAnimationPhase] = useState(0)

   useEffect(() => {
      if (isOpen) {
         setShowCelebration(true)
         setAnimationPhase(0)

         const phase1Timer = setTimeout(() => setAnimationPhase(1), 2000)

         const phase2Timer = setTimeout(() => setAnimationPhase(2), 5000)

         const phase3Timer = setTimeout(() => {
            setShowCelebration(false)
            setTimeout(onClose, 500)
         }, 8000)

         return () => {
            clearTimeout(phase1Timer)
            clearTimeout(phase2Timer)
            clearTimeout(phase3Timer)
         }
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
            gradient: "from-purple-500 via-pink-500 to-red-500",
            title: "MEGA DEAL CLOSED!",
            subtitle: "Outstanding Performance!",
            icons: ["💎", "🏆", "💰", "⭐", "🚀", "🎯"],
            bgPattern: "bg-gradient-to-br from-purple-500/30 to-pink-600/30",
            particles: ["✨", "💫", "🌟", "⭐", "💎", "🏆"],
         }
      } else if (leadValue >= 50000) {
         return {
            type: "milestone",
            gradient: "from-blue-500 via-cyan-500 to-teal-500",
            title: "BIG DEAL CLOSED!",
            subtitle: "Excellent Work!",
            icons: ["🎯", "🏆", "💰", "🚀", "⭐", "🎉"],
            bgPattern: "bg-gradient-to-br from-blue-500/30 to-cyan-600/30",
            particles: ["✨", "💫", "🌟", "⭐", "🎯", "🏆"],
         }
      } else {
         return {
            type: "standard",
            gradient: "from-green-500 via-emerald-500 to-teal-500",
            title: "DEAL CLOSED!",
            subtitle: "Great Job!",
            icons: ["🎉", "🏆", "💰", "⭐", "🎯", "🚀"],
            bgPattern: "bg-gradient-to-br from-green-500/30 to-emerald-600/30",
            particles: ["✨", "💫", "🌟", "⭐", "🎉", "🏆"],
         }
      }
   }

   const config = getCelebrationConfig()

   if (!isOpen || !showCelebration) return null

   return (
      <div className='fixed inset-0 z-50 overflow-hidden'>
      
         <div
            className={`absolute inset-0 bg-gradient-to-br ${config.gradient} ${config.bgPattern}`}
         >
           
            <div className='absolute inset-0 overflow-hidden'>
               {config.particles.map((particle, index) => (
                  <div
                     key={index}
                     className={`absolute text-4xl animate-bounce opacity-30`}
                     style={{
                        left: `${Math.random() * 100}%`,
                        top: `${Math.random() * 100}%`,
                        animationDelay: `${Math.random() * 2}s`,
                        animationDuration: `${2 + Math.random() * 2}s`,
                     }}
                  >
                     {particle}
                  </div>
               ))}
            </div>
         </div>

      
         <div className='relative z-10 flex items-center justify-center min-h-screen p-8'>
            <div className='text-center max-w-4xl mx-auto'>
     
               {animationPhase >= 0 && (
                  <div
                     className={`transition-all duration-1000 ${
                        animationPhase >= 1
                           ? "opacity-0 scale-50"
                           : "opacity-100 scale-100"
                     }`}
                  >
                     <div className='text-8xl mb-8 animate-bounce'>{config.icons[0]}</div>
                     <h1 className='text-6xl md:text-8xl font-bold text-white mb-4 drop-shadow-2xl'>
                        {config.title}
                     </h1>
                     <p className='text-2xl md:text-3xl text-white/90 mb-8 drop-shadow-lg'>
                        {config.subtitle}
                     </p>
                  </div>
               )}

          
               {animationPhase >= 1 && (
                  <div
                     className={`transition-all duration-1000 ${
                        animationPhase >= 2
                           ? "opacity-0 translate-y-8"
                           : "opacity-100 translate-y-0"
                     }`}
                  >
                     <div className='bg-white/20 backdrop-blur-lg rounded-3xl p-8 mb-8 border border-white/30'>
                        <div className='grid grid-cols-1 md:grid-cols-3 gap-8'>
                           <div className='text-center'>
                              <h3 className='text-xl font-bold text-white mb-2'>Lead</h3>
                              <p className='text-white/90 text-lg'>{leadName}</p>
                           </div>

                           {employeeName && (
                              <div className='text-center'>
                                 <h3 className='text-xl font-bold text-white mb-2'>
                                    Assigned To
                                 </h3>
                                 <p className='text-white/90 text-lg'>{employeeName}</p>
                              </div>
                           )}

                           {leadValue > 0 && (
                              <div className='text-center'>
                                 <h3 className='text-xl font-bold text-white mb-2'>
                                    Value
                                 </h3>
                                 <p className='text-white/90 text-2xl font-bold'>
                                    {formatCurrency(leadValue)}
                                 </p>
                              </div>
                           )}
                        </div>
                     </div>

                   
                     <div className='flex justify-center space-x-6 mb-8'>
                        {config.icons.slice(1).map((icon, index) => (
                           <div
                              key={index}
                              className='text-5xl animate-bounce'
                              style={{ animationDelay: `${index * 200}ms` }}
                           >
                              {icon}
                           </div>
                        ))}
                     </div>
                  </div>
               )}

         
               {animationPhase >= 2 && (
                  <div className='transition-all duration-1000 opacity-100'>
                     <p className='text-2xl text-white/90 mb-8'>
                        Lead successfully moved to "Closed Won"
                     </p>

              
                     {leadValue >= 100000 && (
                        <div className='bg-yellow-400/30 border-2 border-yellow-400/50 rounded-2xl p-6 mb-8 backdrop-blur-sm'>
                           <div className='flex items-center justify-center space-x-4'>
                              <span className='text-yellow-200 font-bold text-2xl'>
                                 HIGH VALUE DEAL ACHIEVED!
                              </span>
                           </div>
                        </div>
                     )}

                     <button
                        onClick={() => {
                           setShowCelebration(false)
                           onClose()
                        }}
                        className='bg-white/20 hover:bg-white/30 text-white px-8 py-4 rounded-2xl text-xl font-semibold transition-all duration-300 backdrop-blur-sm border border-white/30'
                     >
                        Continue
                     </button>
                  </div>
               )}
            </div>
         </div>

         <button
            onClick={() => {
               setShowCelebration(false)
               onClose()
            }}
            className='absolute top-8 right-8 text-white/70 hover:text-white transition-colors z-20'
         >
            <span className='text-3xl'>✕</span>
         </button>
      </div>
   )
}

export default FullScreenCelebration
