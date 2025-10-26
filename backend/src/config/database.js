const dotenv = require("dotenv")

dotenv.config()

const config = {
   port: process.env.PORT || 5000,

   mongodb: {
      uri: process.env.MONGODB_URI || "mongodb://localhost:27017/crm",
      // options: {
      //    useNewUrlParser: true,
      //    useUnifiedTopology: true,
      // },
   },

   jwt: {
      secret: process.env.JWT_SECRET || "your_jwt_secret_key_here_change_in_production",
      expiresIn: "7d",
   },

   cors: {
      origin:
         process.env.FRONTEND_URL || "http://localhost:3001" || "http://localhost:3000",
      credentials: true,
   },
}

module.exports = config
