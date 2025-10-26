const Lead = require("../models/Lead")

class LeadService {
   async getAllLeads(userId) {
      return await Lead.find({ assignedTo: userId }).sort({ createdAt: -1 })
   }

   async getLeadById(leadId, userId) {
      const lead = await Lead.findOne({
         _id: leadId,
         assignedTo: userId,
      })

      if (!lead) {
         throw new Error("Lead not found")
      }

      return lead
   }

   async createLead(leadData, userId) {
      const lead = new Lead({
         ...leadData,
         assignedTo: userId,
      })
      await lead.save()
      return lead
   }


   async updateLead(leadId, updateData, userId) {
      const lead = await Lead.findOneAndUpdate(
         { _id: leadId, assignedTo: userId },
         updateData,
         { new: true, runValidators: true }
      )

      if (!lead) {
         throw new Error("Lead not found")
      }

      return lead
   }

   async updateLeadStatus(leadId, status, userId) {
      const lead = await Lead.findOneAndUpdate(
         { _id: leadId, assignedTo: userId },
         { status },
         { new: true }
      )

      if (!lead) {
         throw new Error("Lead not found")
      }

      return lead
   }

   async deleteLead(leadId, userId) {
      const lead = await Lead.findOneAndDelete({
         _id: leadId,
         assignedTo: userId,
      })

      if (!lead) {
         throw new Error("Lead not found")
      }

      return { message: "Lead deleted successfully" }
   }
}

module.exports = new LeadService()
