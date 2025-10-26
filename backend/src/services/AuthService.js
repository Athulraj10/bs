const User = require("../models/User")
const { generateToken } = require("../utils/jwt")

class AuthService {
   async register(userData) {
      const { name, email, password } = userData

      const existingUser = await User.findOne({ email })
      if (existingUser) {
         throw new Error("User already exists")
      }

      const user = new User({ name, email, password })
      await user.save()

      const token = generateToken(user._id)

      return {
         token,
         user: {
            id: user._id,
            name: user.name,
            email: user.email,
            role: user.role,
            isActive: user.isActive,
         },
      }
   }


   async login(credentials) {
      const { email, password } = credentials

      const user = await User.findOne({ email })
      if (!user) {
         throw new Error("Invalid credentials")
      }

      if (!user.isActive) {
         throw new Error("Account is deactivated")
      }

      const isMatch = await user.comparePassword(password)
      if (!isMatch) {
         throw new Error("Invalid credentials")
      }

      const token = generateToken(user._id)

      return {
         token,
         user: {
            id: user._id,
            name: user.name,
            email: user.email,
            role: user.role,
            isActive: user.isActive,
         },
      }
   }


   async getUserById(userId) {
      const user = await User.findById(userId)
      if (!user) {
         throw new Error("User not found")
      }

      return {
         id: user._id,
         name: user.name,
         email: user.email,
         role: user.role,
         isActive: user.isActive,
      }
   }
}

module.exports = new AuthService()
