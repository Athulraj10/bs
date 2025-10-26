const express = require("express")
const router = express.Router()
const EmployeeController = require("../controllers/EmployeeController")
const auth = require("../middleware/auth")
const {
   createEmployeeValidation,
   updateEmployeeValidation,
   assignLeadValidation,
   handleValidationErrors,
} = require("../utils/validation")

router.get("/", auth, EmployeeController.getAllEmployees)
router.get("/stats", auth, EmployeeController.getAllEmployeesWithStats)
router.get("/:id", auth, EmployeeController.getEmployeeById)
router.get("/:id/stats", auth, EmployeeController.getEmployeeStats)
router.post(
   "/",
   auth,
   createEmployeeValidation,
   handleValidationErrors,
   EmployeeController.createEmployee
)
router.put(
   "/:id",
   auth,
   updateEmployeeValidation,
   handleValidationErrors,
   EmployeeController.updateEmployee
)
router.delete("/:id", auth, EmployeeController.deleteEmployee)
router.post(
   "/assign-lead",
   auth,
   assignLeadValidation,
   handleValidationErrors,
   EmployeeController.assignLeadToEmployee
)

module.exports = router
