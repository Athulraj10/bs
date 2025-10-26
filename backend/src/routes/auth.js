const express = require("express")
const AuthController = require("../controllers/AuthController")
const authMiddleware = require("../middleware/auth")
const {
   registerValidation,
   loginValidation,
   handleValidationErrors,
} = require("../utils/validation")

const router = express.Router()

router.post(
   "/register",
   registerValidation,
   handleValidationErrors,
   AuthController.register
)
router.post("/login", loginValidation, handleValidationErrors, AuthController.login)
router.get("/me", authMiddleware, AuthController.getCurrentUser)
router.post("/logout", authMiddleware, AuthController.logout)

module.exports = router
