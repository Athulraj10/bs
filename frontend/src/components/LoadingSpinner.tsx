"use client"

import React from "react"

interface LoadingSpinnerProps {
   size?: "sm" | "md" | "lg"
   text?: string
   fullScreen?: boolean
}

export default function LoadingSpinner({
   size = "md",
   text = "Loading...",
   fullScreen = false,
}: LoadingSpinnerProps) {
   const sizeClasses = {
      sm: "w-4 h-4",
      md: "w-8 h-8",
      lg: "w-12 h-12",
   }

   const content = (
      <div className='flex flex-col items-center justify-center space-y-2'>
         <div
            className={`${sizeClasses[size]} border-2 border-gray-300 border-t-primary-600 rounded-full animate-spin`}
            role='status'
            aria-label='Loading'
         />
         {text && <p className='text-sm text-gray-600'>{text}</p>}
      </div>
   )

   if (fullScreen) {
      return (
         <div className='min-h-screen bg-gray-50 flex items-center justify-center'>
            {content}
         </div>
      )
   }

   return content
}
