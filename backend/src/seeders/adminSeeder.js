const mongoose = require("mongoose")
const User = require("../models/User")
const config = require("../config/database")

const adminUsers = [
   {
      name: "Super Admin",
      email: "admin@crm.com",
      password: "admin123",
      passwordText: "admin123",
      role: "admin",
   },
   {
      name: "John Manager",
      email: "manager@crm.com",
      password: "manager123",
      passwordText: "manager123",
      role: "manager",
   },
   {
      name: "Jane Sales",
      email: "sales@crm.com",
      password: "sales123",
      passwordText: "sales123",
      role: "sales",
   },
]

async function seedAdminUsers() {
   try {
      console.log("Starting admin user seeding...")
      await mongoose.connect(config.mongodb.uri, config.mongodb.options)
      console.log("✅ Connected to MongoDB")
      await User.deleteMany({
         email: { $in: adminUsers.map((user) => user.email) },
      })
      console.log("Cleared existing admin users")

      const createdUsers = []
      for (const userData of adminUsers) {
         try {
            const user = new User(userData)

            await user.save()
            createdUsers.push({
               name: user.name,
               email: user.email,
               role: userData.role,
            })
            console.log(
               `✅ Created ${userData.role}: ${user.email}, Password: ${userData.password}, Password Text: ${userData.passwordText}`
            )
         } catch (error) {
            console.error(`❌ Failed to create user ${userData.email}:`, error.message)
         }
      }

      console.log("\nAdmin user seeding completed!")
      console.log(" Created users:")
      createdUsers.forEach((user) => {
         console.log(`   - ${user.name} (${user.email}) - Role: ${user.role}`)
      })

      console.log("\n Default login credentials:")
      console.log("   Super Admin: admin@crm.com / admin123")
      console.log("   Manager: manager@crm.com / manager123")
      console.log("   Sales: sales@crm.com / sales123")
   } catch (error) {
      console.error("❌ Seeding failed:", error.message)
   } finally {
      await mongoose.connection.close()
      console.log("Database connection closed")
      process.exit(0)
   }
}

if (require.main === module) {
   seedAdminUsers()
}

module.exports = { seedAdminUsers, adminUsers }
