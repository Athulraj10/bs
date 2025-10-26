const AuthService = require("../services/AuthService")
const Response = require("../services/Response")

class AuthController {
   async register(req, res) {
      try {
         const result = await AuthService.register(req.body)
         return Response.successResponseWithData(
            res,
            result,
            "User registered successfully",
            201
         )
      } catch (error) {
         console.error("Registration error:", error)
         let errorMessage = error.message
         if (error.code === 11000) {
            errorMessage = "Email already exists. Please use a different email."
         } else if (error.name === 'ValidationError') {
            const validationErrors = Object.values(error.errors).map(e => e.message).join(', ')
            errorMessage = `Validation error: ${validationErrors}`
         }
         return Response.errorResponseData(res, errorMessage, 400)
      }
   }

   async login(req, res) {
      try {
         const result = await AuthService.login(req.body)
         console.log(result)
         return Response.successResponseWithData(res, result, "Login successful")
      } catch (error) {
         console.error("Login error:", error)
         let errorMessage = error.message
         if (error.message === "Invalid credentials") {
            errorMessage = "Email or password is incorrect. Please check your credentials and try again."
         } else if (error.message === "Account is deactivated") {
            errorMessage = "Your account has been deactivated. Please contact the administrator."
         }
         return Response.errorResponseData(res, errorMessage, 400)
      }
   }


   async getCurrentUser(req, res) {
      try {
         const user = await AuthService.getUserById(req.user._id)
         return Response.successResponseWithData(
            res,
            { user },
            "User data retrieved successfully"
         )
      } catch (error) {
         console.error("Get user error:", error)
         return Response.errorResponseData(res, error.message, 500)
      }
   }


   async logout(req, res) {
      return Response.successResponseWithoutData(res, "Logged out successfully")
   }
}

module.exports = new AuthController()
