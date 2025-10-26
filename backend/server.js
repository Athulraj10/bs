const express = require("express")
const mongoose = require("mongoose")
const cors = require("cors")
const authRoutes = require("./src/routes/auth")
const leadRoutes = require("./src/routes/leads")
const employeeRoutes = require("./src/routes/employees")
const authMiddleware = require("./src/middleware/auth")
const config = require("./src/config/database")

const app = express()


app.use(cors(config.cors))
app.use(express.json())


mongoose
   .connect(config.mongodb.uri, config.mongodb.options)
   .then(() => console.log("MongoDB connected"))
   .catch((err) => console.log("MongoDB connection error:", err))


app.use("/api/auth", authRoutes)
app.use("/api/leads", authMiddleware, leadRoutes)
app.use("/api/employees", authMiddleware, employeeRoutes)


app.get("/api/health", (req, res) => {
   res.json({ message: "CRM Backend is running!" })
})


app.use((err, req, res, next) => {
   console.error("Global error:", err)
   
   if (err.name === "ValidationError") {
      return res.status(400).json({ message: err.message })
   }
   
   if (err.name === "UnauthorizedError" || err.name === "JsonWebTokenError") {
      return res.status(401).json({ message: "Unauthorized access" })
   }
   

   const statusCode = err.statusCode || 500
   const message = err.message || "Internal server error"
   
   res.status(statusCode).json({
      message: message
   })
})

app.listen(config.port, () => {
   console.log(`Server running on port ${config.port}`)
})
