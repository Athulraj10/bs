const mongoose = require("mongoose")
const Employee = require("../models/Employee")
const config = require("../config/database")

const employees = [
   {
      name: "Ahmed Khan",
      email: "ahmed.khan@dxbcrm.com",
      phone: "+971-50-123-4567",
      department: "sales",
      position: "Senior Sales Executive",
      bio: "Experienced sales professional with 6+ years in GCC B2B and enterprise sales.",
      skills: ["Negotiation", "CRM", "Lead Generation", "Client Relations", "GCC Market"],
      targetLeads: 18,
      targetRevenue: 180000,
   },
   {
      name: "Fatima Al Mansoori",
      email: "fatima.mansoori@dxbcrm.com",
      phone: "+971-52-234-5678",
      department: "sales",
      position: "Sales Executive",
      bio: "Dynamic sales executive focused on building long-term partnerships across UAE markets.",
      skills: ["Cold Calling", "Email Marketing", "Presentation", "Follow-up", "Customer Engagement"],
      targetLeads: 14,
      targetRevenue: 140000,
   },
   {
      name: "Omar Hassan",
      email: "omar.hassan@dxbcrm.com",
      phone: "+971-55-345-6789",
      department: "marketing",
      position: "Digital Marketing Specialist",
      bio: "Creative marketer specializing in digital campaigns, content strategy, and regional lead generation.",
      skills: ["Digital Marketing", "Content Creation", "SEO", "Social Media", "Google Ads"],
      targetLeads: 22,
      targetRevenue: 220000,
   },
   {
      name: "Leila Rahman",
      email: "leila.rahman@dxbcrm.com",
      phone: "+971-56-456-7890",
      department: "support",
      position: "Customer Success Executive",
      bio: "Dedicated to ensuring client satisfaction and seamless onboarding experiences for UAE-based customers.",
      skills: ["Customer Service", "Problem Solving", "Training", "Account Management", "Communication"],
      targetLeads: 10,
      targetRevenue: 100000,
   },
   {
      name: "Mohammed Ali",
      email: "mohammed.ali@dxbcrm.com",
      phone: "+971-58-567-8901",
      department: "management",
      position: "Sales Manager",
      bio: "Results-driven manager with strong experience leading sales teams across the Middle East.",
      skills: ["Team Management", "Sales Strategy", "Performance Analysis", "Training", "Business Development"],
      targetLeads: 28,
      targetRevenue: 320000,
   },
]


async function seedEmployees() {
   try {
      console.log("Starting employee seeding...")

      await mongoose.connect(config.mongodb.uri, config.mongodb.options)
      console.log("Connected to MongoDB")

      await Employee.deleteMany({})
      console.log("Cleared existing employees")

      for (const employeeData of employees) {
         const employee = new Employee(employeeData)
         await employee.save()
         console.log(`created employee: ${employee.name} (${employee.email})`)
      }

      console.log("\n Employee seeding completed!")
      console.log(" Created employees:")
      employees.forEach((emp) => {
         console.log(`   - ${emp.name} (${emp.email}) - Role: ${emp.position}`)
      })

      console.log("\nEmployee credentials:")
      employees.forEach((emp) => {
         console.log(`   ${emp.name}: ${emp.email} - Department: ${emp.department}`)
      })

      await mongoose.connection.close()
      console.log(" Database connection closed")
   } catch (error) {
      console.error("❌ Employee seeding failed:", error)
      process.exit(1)
   }
}

seedEmployees()
