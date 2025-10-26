"use client"

import dynamic from "next/dynamic"

interface LoginForm {
   email: string
   password: string
}

const LoginForm = dynamic(() => import("./LoginForm"), {
   ssr: false,
   loading: () => (
      <div className='bg-white rounded-2xl shadow-card p-8'>
         <div className='animate-pulse'>
            <div className='h-4 bg-gray-200 rounded w-3/4 mb-4'></div>
            <div className='h-10 bg-gray-200 rounded mb-4'></div>
            <div className='h-4 bg-gray-200 rounded w-1/2 mb-4'></div>
            <div className='h-10 bg-gray-200 rounded mb-6'></div>
            <div className='h-10 bg-gray-200 rounded'></div>
         </div>
      </div>
   ),
})

export default function LoginPage() {
   return (
      <div style={{ 
         minHeight: '100vh', 
         background: 'linear-gradient(to bottom right, #eff6ff, #f1f5f9)', 
         display: 'flex', 
         alignItems: 'center', 
         justifyContent: 'center', 
         padding: '16px' 
      }}>
         <div style={{ maxWidth: '448px', width: '100%' }}>
            <LoginForm />
         </div>
      </div>
   )
}
