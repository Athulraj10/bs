"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { useForm } from "react-hook-form"
import { useAuth } from "@/contexts/AuthContext"

interface LoginFormData {
   email: string
   password: string
}

export default function LoginForm() {
   const [showPassword, setShowPassword] = useState(false)
   const { login } = useAuth()
   const router = useRouter()

   const {
      register,
      handleSubmit,
      formState: { errors, isSubmitting },
   } = useForm<LoginFormData>()

   const onSubmit = async (data: LoginFormData) => {
      const success = await login(data.email, data.password)
      console.log('success',success)
      if (success) {
         router.push("/dashboard")
      }
   }

   return (
      <div style={{ backgroundColor: 'white', borderRadius: '16px', boxShadow: 'var(--shadow-card)', padding: '32px' }}>
         <form onSubmit={handleSubmit(onSubmit)} style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
            <div>
               <label
                  htmlFor='email'
                  style={{ display: 'block', fontSize: '14px', fontWeight: 500, color: '#374151', marginBottom: '8px' }}
               >
                  Email Address
               </label>
               <div style={{ position: 'relative' }}>
                  <input
                     {...register("email", {
                        required: "Email is required",
                        pattern: {
                           value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                           message: "Invalid email address",
                        },
                     })}
                     type='email'
                     style={{ width: '100%', padding: '12px 16px', border: '1px solid #d1d5db', borderRadius: '8px', outline: 'none' }}
                     placeholder='Enter your email'
                  />
               </div>
               {errors.email && (
                  <p style={{ marginTop: '4px', fontSize: '14px', color: '#dc2626' }}>{errors.email.message}</p>
               )}
            </div>

            <div>
               <label
                  htmlFor='password'
                  style={{ display: 'block', fontSize: '14px', fontWeight: 500, color: '#374151', marginBottom: '8px' }}
               >
                  Password
               </label>
               <div style={{ position: 'relative' }}>
                  <input
                     {...register("password", {
                        required: "Password is required",
                        minLength: {
                           value: 6,
                           message: "Password must be at least 6 characters",
                        },
                     })}
                     type={showPassword ? "text" : "password"}
                     style={{ width: '100%', padding: '12px 40px 12px 40px', border: '1px solid #d1d5db', borderRadius: '8px', outline: 'none' }}
                     placeholder='Enter your password'
                  />
                  <button
                     type='button'
                     onClick={() => setShowPassword(!showPassword)}
                     style={{ position: 'absolute', right: '12px', top: '50%', transform: 'translateY(-50%)', background: 'none', border: 'none', cursor: 'pointer', fontSize: '18px' }}
                  >
                     {showPassword ? "hide" : "show"}
                  </button>
               </div>
               {errors.password && (
                  <p style={{ marginTop: '4px', fontSize: '14px', color: '#dc2626' }}>{errors.password.message}</p>
               )}
            </div>

            <button
               type='submit'
               disabled={isSubmitting}
               style={{ 
                  width: '100%', 
                  backgroundColor: '#2563eb', 
                  color: 'white', 
                  padding: '12px 16px', 
                  borderRadius: '8px', 
                  fontWeight: 500,
                  border: 'none',
                  cursor: isSubmitting ? 'not-allowed' : 'pointer',
                  opacity: isSubmitting ? 0.5 : 1,
                  fontSize: '16px'
               }}
            >
               {isSubmitting ? "Signing in..." : "Sign In"}
            </button>
         </form>
      </div>
   )
}
