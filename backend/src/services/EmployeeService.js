const Employee = require("../models/Employee")
const Lead = require("../models/Lead")

class EmployeeService {

   async getAllEmployees() {
      return await Employee.find({ isActive: true }).sort({ name: 1 })
   }


   async getEmployeeById(employeeId) {
      const employee = await Employee.findById(employeeId)
      if (!employee) {
         throw new Error("Employee not found")
      }
      return employee
   }

   async createEmployee(employeeData) {
      const employee = new Employee(employeeData)
      await employee.save()
      return employee
   }


   async updateEmployee(employeeId, updateData) {
      const employee = await Employee.findByIdAndUpdate(employeeId, updateData, {
         new: true,
         runValidators: true,
      })
      if (!employee) {
         throw new Error("Employee not found")
      }
      return employee
   }

   async deleteEmployee(employeeId) {
      const employee = await Employee.findByIdAndUpdate(
         employeeId,
         { isActive: false },
         { new: true }
      )
      if (!employee) {
         throw new Error("Employee not found")
      }
      return { message: "Employee deactivated successfully" }
   }

   async getEmployeeStats(employeeId) {
      const employee = await Employee.findById(employeeId)
      if (!employee) {
         throw new Error("Employee not found")
      }

      const leads = await Lead.find({ assignedEmployee: employeeId })

      const stats = {
         totalLeads: leads.length,
         newLeads: leads.filter((lead) => lead.status === "new").length,
         contactedLeads: leads.filter((lead) => lead.status === "contacted").length,
         qualifiedLeads: leads.filter((lead) => lead.status === "qualified").length,
         proposalLeads: leads.filter((lead) => lead.status === "proposal").length,
         negotiationLeads: leads.filter((lead) => lead.status === "negotiation").length,
         closedWonLeads: leads.filter((lead) => lead.status === "closed-won").length,
         closedLostLeads: leads.filter((lead) => lead.status === "closed-lost").length,
         totalRevenue: leads
            .filter((lead) => lead.status === "closed-won")
            .reduce((sum, lead) => sum + (lead.value || 0), 0),
         conversionRate:
            leads.length > 0
               ? (
                    (leads.filter((lead) => lead.status === "closed-won").length /
                       leads.length) *
                    100
                 ).toFixed(2)
               : 0,
         targetProgress: {
            leads: leads.length,
            targetLeads: employee.targetLeads,
            percentage: ((leads.length / employee.targetLeads) * 100).toFixed(2),
         },
         revenueProgress: {
            revenue: leads
               .filter((lead) => lead.status === "closed-won")
               .reduce((sum, lead) => sum + (lead.value || 0), 0),
            targetRevenue: employee.targetRevenue,
            percentage:
               employee.targetRevenue > 0
                  ? (
                       (leads
                          .filter((lead) => lead.status === "closed-won")
                          .reduce((sum, lead) => sum + (lead.value || 0), 0) /
                          employee.targetRevenue) *
                       100
                    ).toFixed(2)
                  : 0,
         },
      }

      return stats
   }


   async getAllEmployeesWithStats() {
      const employees = await this.getAllEmployees()
      const employeesWithStats = await Promise.all(
         employees.map(async (employee) => {
            const stats = await this.getEmployeeStats(employee._id)
            return {
               ...employee.toObject(),
               stats,
            }
         })
      )
      return employeesWithStats
   }


   async assignLeadToEmployee(leadId, employeeId) {
      const employee = await Employee.findById(employeeId)
      if (!employee) {
         throw new Error("Employee not found")
      }

      const lead = await Lead.findByIdAndUpdate(
         leadId,
         { assignedEmployee: employeeId },
         { new: true }
      )
      if (!lead) {
         throw new Error("Lead not found")
      }
      return lead
   }
}

module.exports = new EmployeeService()
