const { body, validationResult } = require("express-validator")
const Response = require("../services/Response")

const registerValidation = [
   body("name")
      .trim()
      .isLength({ min: 2 })
      .withMessage("Name must be at least 2 characters"),
   body("email").isEmail().normalizeEmail().withMessage("Please provide a valid email"),
   body("password")
      .isLength({ min: 6 })
      .withMessage("Password must be at least 6 characters"),
]


const loginValidation = [
   body("email").isEmail().normalizeEmail().withMessage("Please provide a valid email"),
   body("password").exists().withMessage("Password is required"),
]

const createLeadValidation = [
   body("name")
      .trim()
      .isLength({ min: 2 })
      .withMessage("Name must be at least 2 characters"),
   body("email").isEmail().normalizeEmail().withMessage("Please provide a valid email"),
   body("phone")
      .trim()
      .isLength({ min: 10 })
      .withMessage("Phone must be at least 10 characters"),
   body("company").optional().trim(),
   body("status")
      .optional()
      .isIn([
         "new",
         "contacted",
         "qualified",
         "proposal",
         "negotiation",
         "closed-won",
         "closed-lost",
      ]),
   body("source")
      .optional()
      .isIn(["website", "referral", "social", "email", "phone", "other"]),
   body("notes").optional().trim(),
   body("value").optional().isNumeric().withMessage("Value must be a number"),
   body("lastContactDate").optional().isISO8601().withMessage("Invalid date format"),
   body("nextFollowUp").optional().isISO8601().withMessage("Invalid date format"),
]


const updateLeadValidation = [
   body("name")
      .optional()
      .trim()
      .isLength({ min: 2 })
      .withMessage("Name must be at least 2 characters"),
   body("email")
      .optional()
      .isEmail()
      .normalizeEmail()
      .withMessage("Please provide a valid email"),
   body("phone")
      .optional()
      .trim()
      .isLength({ min: 10 })
      .withMessage("Phone must be at least 10 characters"),
   body("company").optional().trim(),
   body("status")
      .optional()
      .isIn([
         "new",
         "contacted",
         "qualified",
         "proposal",
         "negotiation",
         "closed-won",
         "closed-lost",
      ]),
   body("source")
      .optional()
      .isIn(["website", "referral", "social", "email", "phone", "other"]),
   body("notes").optional().trim(),
   body("value").optional().isNumeric().withMessage("Value must be a number"),
   body("lastContactDate").optional().isISO8601().withMessage("Invalid date format"),
   body("nextFollowUp").optional().isISO8601().withMessage("Invalid date format"),
]

const updateLeadStatusValidation = [
   body("status")
      .isIn([
         "new",
         "contacted",
         "qualified",
         "proposal",
         "negotiation",
         "closed-won",
         "closed-lost",
      ])
      .withMessage("Invalid status"),
]


const createEmployeeValidation = [
   body("name")
      .trim()
      .isLength({ min: 2 })
      .withMessage("Name must be at least 2 characters"),
   body("email").isEmail().normalizeEmail().withMessage("Please provide a valid email"),
   body("phone")
      .trim()
      .isLength({ min: 10 })
      .withMessage("Phone must be at least 10 characters"),
   body("department").optional().isIn(["sales", "marketing", "support", "management"]),
   body("position")
      .trim()
      .isLength({ min: 2 })
      .withMessage("Position must be at least 2 characters"),
   body("bio").optional().trim(),
   body("skills").optional().isArray(),
   body("targetLeads")
      .optional()
      .isNumeric()
      .withMessage("Target leads must be a number"),
   body("targetRevenue")
      .optional()
      .isNumeric()
      .withMessage("Target revenue must be a number"),
]


const updateEmployeeValidation = [
   body("name")
      .optional()
      .trim()
      .isLength({ min: 2 })
      .withMessage("Name must be at least 2 characters"),
   body("email")
      .optional()
      .isEmail()
      .normalizeEmail()
      .withMessage("Please provide a valid email"),
   body("phone")
      .optional()
      .trim()
      .isLength({ min: 10 })
      .withMessage("Phone must be at least 10 characters"),
   body("department").optional().isIn(["sales", "marketing", "support", "management"]),
   body("position")
      .optional()
      .trim()
      .isLength({ min: 2 })
      .withMessage("Position must be at least 2 characters"),
   body("bio").optional().trim(),
   body("skills").optional().isArray(),
   body("targetLeads")
      .optional()
      .isNumeric()
      .withMessage("Target leads must be a number"),
   body("targetRevenue")
      .optional()
      .isNumeric()
      .withMessage("Target revenue must be a number"),
   body("isActive").optional().isBoolean().withMessage("isActive must be a boolean"),
]


const assignLeadValidation = [
   body("leadId").isMongoId().withMessage("Valid lead ID is required"),
   body("employeeId").isMongoId().withMessage("Valid employee ID is required"),
]


const handleValidationErrors = (req, res, next) => {
   const errors = validationResult(req)
   if (!errors.isEmpty()) {
      const formattedErrors = errors.array().map(err => ({
         field: err.path || err.param,
         message: err.msg,
         value: err.value
      }))
      
      const errorMessage = formattedErrors.map(err => `${err.field}: ${err.message}`).join('; ')
      
      console.log('Validation errors:', formattedErrors)
      return Response.validationErrorResponseData(res, errorMessage, 400)
   }
   next()
}

module.exports = {
   registerValidation,
   loginValidation,
   createLeadValidation,
   updateLeadValidation,
   updateLeadStatusValidation,
   createEmployeeValidation,
   updateEmployeeValidation,
   assignLeadValidation,
   handleValidationErrors,
}
