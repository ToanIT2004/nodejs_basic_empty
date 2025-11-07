const validateMiddleware = require("./validate.middleware")
const errorMiddleware = require("./error.middleware")
const authMiddleware = require("./auth.middleware")
const uploadImageMiddleware = require("./upload-image.middleware")

module.exports = {
   validateMiddleware,
   errorMiddleware,
   authMiddleware,
   uploadImageMiddleware
}