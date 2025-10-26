const express = require("express")
const LeadController = require("../controllers/LeadController")
const {
   createLeadValidation,
   updateLeadValidation,
   updateLeadStatusValidation,
   handleValidationErrors,
} = require("../utils/validation")

const router = express.Router()
router.get("/", LeadController.getAllLeads)
router.get("/:id", LeadController.getLeadById)
router.post("/", createLeadValidation, handleValidationErrors, LeadController.createLead)
router.put(
   "/:id",
   updateLeadValidation,
   handleValidationErrors,
   LeadController.updateLead
)
router.patch(
   "/:id/status",
   updateLeadStatusValidation,
   handleValidationErrors,
   LeadController.updateLeadStatus
)
router.delete("/:id", LeadController.deleteLead)
module.exports = router
