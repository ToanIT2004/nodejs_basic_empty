require('dotenv').config()
const createError = require("http-errors")
const tokenHandle = require("../utils/token.util")

const authMiddleware = (req, res, next) => {
   const token = req.cookies?.accessToken;
   if (!token) return next(createError.Unauthorized('Unauthorized'));

   try {
      req.user = tokenHandle.verifyAccessToken(token);
      next();
   } catch {
      next(createError.Unauthorized('Unauthorized'));
   }
}

module.exports = authMiddleware
