import axios from "axios"

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000"

const api = axios.create({
   baseURL: API_BASE_URL,
   headers: {
      "Content-Type": "application/json",
   },
})

api.interceptors.request.use(
   (config) => {
      if (typeof window !== "undefined") {
         const token = localStorage.getItem("adminToken")
         if (token) {
            config.headers.Authorization = `Bearer ${token}`
         }
      }
      return config
   },
   (error) => {
      return Promise.reject(error)
   }
)

api.interceptors.response.use(
   (response) => response,
   (error) => {
      if (error.response?.data?.message) {
         error.message = error.response.data.message
      } else if (error.response?.data) {
         const data = error.response.data
         if (typeof data === 'string') {
            error.message = data
         } else if (data.errors && Array.isArray(data.errors)) {
            error.message = data.errors.map((e: any) => e.msg || e.message || e).join(', ')
         } else if (error.response.statusText) {
            error.message = error.response.statusText
         }
      } else if (!error.message) {
         error.message = 'An unexpected error occurred'
      }

      if (error.response?.status === 401) {
         if (typeof window !== "undefined") {
            localStorage.removeItem("adminToken")
            window.location.href = "/login"
         }
      }
      return Promise.reject(error)
   }
)

export default api
