const mongoose = require("mongoose")

const leadSchema = new mongoose.Schema(
   {
      name: {
         type: String,
         required: true,
         trim: true,
      },
      email: {
         type: String,
         required: true,
         trim: true,
      },
      phone: {
         type: String,
         required: true,
         trim: true,
      },
      company: {
         type: String,
         trim: true,
      },
      status: {
         type: String,
         enum: [
            "new",
            "contacted",
            "qualified",
            "proposal",
            "negotiation",
            "closed-won",
            "closed-lost",
         ],
         default: "new",
      },
      source: {
         type: String,
         enum: ["website", "referral", "social", "email", "phone", "other"],
         default: "website",
      },
      notes: {
         type: String,
         trim: true,
      },
      value: {
         type: Number,
         min: 0,
      },
      assignedTo: {
         type: mongoose.Schema.Types.ObjectId,
         ref: "User",
         required: true,
      },
      assignedEmployee: {
         type: mongoose.Schema.Types.ObjectId,
         ref: "Employee",
         required: false,
      },
      lastContactDate: {
         type: Date,
      },
      nextFollowUp: {
         type: Date,
      },
   },
   {
      timestamps: true,
   }
)

module.exports = mongoose.model("Lead", leadSchema)
