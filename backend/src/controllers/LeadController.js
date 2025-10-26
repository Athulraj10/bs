const LeadService = require("../services/LeadService")
const Response = require("../services/Response")

class LeadController {
   async getAllLeads(req, res) {
      try {
         const leads = await LeadService.getAllLeads(req.user._id)
         return Response.successResponseWithData(
            res,
            leads,
            "Leads retrieved successfully"
         )
      } catch (error) {
         console.error("Get leads error:", error)
         const errorMessage = `Failed to retrieve leads: ${error.message}`
         return Response.errorResponseData(res, errorMessage, 500)
      }
   }


   async getLeadById(req, res) {
      try {
         const lead = await LeadService.getLeadById(req.params.id, req.user._id)
         return Response.successResponseWithData(res, lead, "Lead retrieved successfully")
      } catch (error) {
         console.error("Get lead error:", error)
         if (error.message === "Lead not found") {
            return Response.errorResponseData(res, error.message, 404)
         } else {
            return Response.errorResponseData(res, "Failed to retrieve lead", 500)
         }
      }
   }


   async createLead(req, res) {
      try {
         const lead = await LeadService.createLead(req.body, req.user._id)
         return Response.successResponseWithData(
            res,
            lead,
            "Lead created successfully",
            201
         )
      } catch (error) {
         console.error("Create lead error:", error)
         let errorMessage = `Failed to create lead: ${error.message}`
         if (error.name === 'ValidationError') {
            const validationErrors = Object.values(error.errors).map(e => e.message).join(', ')
            errorMessage = `Validation errors: ${validationErrors}`
         }
         return Response.errorResponseData(res, errorMessage, error.name === 'ValidationError' ? 400 : 500)
      }
   }

 
   async updateLead(req, res) {
      try {
         const lead = await LeadService.updateLead(req.params.id, req.body, req.user._id)
         return Response.successResponseWithData(res, lead, "Lead updated successfully")
      } catch (error) {
         console.error("Update lead error:", error)
         if (error.message === "Lead not found") {
            return Response.errorResponseData(res, "Lead not found. It may have been deleted or you don't have permission to access it.", 404)
         } else {
            let errorMessage = `Failed to update lead: ${error.message}`
            if (error.name === 'ValidationError') {
               const validationErrors = Object.values(error.errors).map(e => e.message).join(', ')
               errorMessage = `Validation errors: ${validationErrors}`
            }
            return Response.errorResponseData(res, errorMessage, error.name === 'ValidationError' ? 400 : 500)
         }
      }
   }


   async updateLeadStatus(req, res) {
      try {
         const lead = await LeadService.updateLeadStatus(
            req.params.id,
            req.body.status,
            req.user._id
         )
         return Response.successResponseWithData(
            res,
            lead,
            "Lead status updated successfully"
         )
      } catch (error) {
         console.error("Update lead status error:", error)
         if (error.message === "Lead not found") {
            return Response.errorResponseData(res, "Lead not found. It may have been deleted or you don't have permission to access it.", 404)
         } else {
            let errorMessage = `Failed to update lead status: ${error.message}`
            return Response.errorResponseData(res, errorMessage, 500)
         }
      }
   }


   async deleteLead(req, res) {
      try {
         const result = await LeadService.deleteLead(req.params.id, req.user._id)
         return Response.successResponseWithData(res, result, "Lead deleted successfully")
      } catch (error) {
         console.error("Delete lead error:", error)
         if (error.message === "Lead not found") {
            return Response.errorResponseData(res, "Lead not found. It may have already been deleted or you don't have permission to delete it.", 404)
         } else {
            const errorMessage = `Failed to delete lead: ${error.message}`
            return Response.errorResponseData(res, errorMessage, 500)
         }
      }
   }
}

module.exports = new LeadController()
