const mongoose = require("mongoose")

const employeeSchema = new mongoose.Schema(
   {
      name: {
         type: String,
         required: true,
         trim: true,
      },
      email: {
         type: String,
         required: true,
         unique: true,
         trim: true,
         lowercase: true,
      },
      phone: {
         type: String,
         required: true,
         trim: true,
      },
      department: {
         type: String,
         enum: ["sales", "marketing", "support", "management"],
         default: "sales",
      },
      position: {
         type: String,
         required: true,
         trim: true,
      },
      hireDate: {
         type: Date,
         default: Date.now,
      },
      isActive: {
         type: Boolean,
         default: true,
      },
      avatar: {
         type: String,
         default: "",
      },
      bio: {
         type: String,
         trim: true,
      },
      skills: [
         {
            type: String,
            trim: true,
         },
      ],
      targetLeads: {
         type: Number,
         default: 10,
      },
      targetRevenue: {
         type: Number,
         default: 100000,
      },
   },
   {
      timestamps: true,
   }
)

employeeSchema.index({ email: 1 })
employeeSchema.index({ department: 1 })
employeeSchema.index({ isActive: 1 })

module.exports = mongoose.model("Employee", employeeSchema)
