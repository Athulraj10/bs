const EmployeeService = require("../services/EmployeeService")
const Response = require("../services/Response")

class EmployeeController {
   async getAllEmployees(req, res) {
      try {
         const employees = await EmployeeService.getAllEmployees()
         return Response.successResponseWithData(
            res,
            employees,
            "Employees retrieved successfully"
         )
      } catch (error) {
         console.error("Get employees error:", error)
         return Response.errorResponseData(res, "Failed to retrieve employees", 500)
      }
   }

   async getAllEmployeesWithStats(req, res) {
      try {
         const employees = await EmployeeService.getAllEmployeesWithStats()
         return Response.successResponseWithData(
            res,
            employees,
            "Employees with stats retrieved successfully"
         )
      } catch (error) {
         console.error("Get employees with stats error:", error)
         return Response.errorResponseData(
            res,
            "Failed to retrieve employees with stats",
            500
         )
      }
   }

   async getEmployeeById(req, res) {
      try {
         const employee = await EmployeeService.getEmployeeById(req.params.id)
         return Response.successResponseWithData(
            res,
            employee,
            "Employee retrieved successfully"
         )
      } catch (error) {
         console.error("Get employee error:", error)
         return Response.errorResponseData(res, error.message, 404)
      }
   }


   async getEmployeeStats(req, res) {
      try {
         const stats = await EmployeeService.getEmployeeStats(req.params.id)
         return Response.successResponseWithData(
            res,
            stats,
            "Employee stats retrieved successfully"
         )
      } catch (error) {
         console.error("Get employee stats error:", error)
         return Response.errorResponseData(res, error.message, 404)
      }
   }


   async createEmployee(req, res) {
      try {
         const employee = await EmployeeService.createEmployee(req.body)
         return Response.successResponseWithData(
            res,
            employee,
            "Employee created successfully",
            201
         )
      } catch (error) {
         console.error("Create employee error:", error)
         let errorMessage = `Failed to create employee: ${error.message}`
         if (error.name === 'ValidationError') {
            const validationErrors = Object.values(error.errors).map(e => e.message).join(', ')
            errorMessage = `Validation errors: ${validationErrors}`
         } else if (error.code === 11000) {
            const field = Object.keys(error.keyPattern)[0]
            errorMessage = `${field.charAt(0).toUpperCase() + field.slice(1)} already exists. Please use a different ${field}.`
         }
         return Response.errorResponseData(res, errorMessage, error.name === 'ValidationError' || error.code === 11000 ? 400 : 500)
      }
   }

   async updateEmployee(req, res) {
      try {
         const employee = await EmployeeService.updateEmployee(req.params.id, req.body)
         return Response.successResponseWithData(
            res,
            employee,
            "Employee updated successfully"
         )
      } catch (error) {
         console.error("Update employee error:", error)
         let errorMessage = error.message
         if (error.message === "Employee not found") {
            errorMessage = "Employee not found. It may have been deleted."
         } else if (error.name === 'ValidationError') {
            const validationErrors = Object.values(error.errors).map(e => e.message).join(', ')
            errorMessage = `Validation errors: ${validationErrors}`
         }
         return Response.errorResponseData(res, errorMessage, error.name === 'ValidationError' ? 400 : 404)
      }
   }

   async deleteEmployee(req, res) {
      try {
         const result = await EmployeeService.deleteEmployee(req.params.id)
         return Response.successResponseWithoutData(res, result.message)
      } catch (error) {
         console.error("Delete employee error:", error)
         const errorMessage = error.message === "Employee not found" 
            ? "Employee not found. It may have already been deleted." 
            : error.message
         return Response.errorResponseData(res, errorMessage, 404)
      }
   }


   async assignLeadToEmployee(req, res) {
      try {
         const { leadId, employeeId } = req.body
         const lead = await EmployeeService.assignLeadToEmployee(leadId, employeeId)
         return Response.successResponseWithData(
            res,
            lead,
            "Lead assigned to employee successfully"
         )
      } catch (error) {
         console.error("Assign lead error:", error)
         let errorMessage = error.message
         if (error.message === "Employee not found") {
            errorMessage = "Employee not found. Please select a valid employee."
         } else if (error.message === "Lead not found") {
            errorMessage = "Lead not found. The lead may have been deleted."
         }
         return Response.errorResponseData(res, errorMessage, 400)
      }
   }
}

module.exports = new EmployeeController()
