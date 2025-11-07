const jwt = require('jsonwebtoken')

const generateAccessToken = (payload) => {
   const result = jwt.sign(payload, process.env.ACCESS_SECRET, {
      expiresIn: process.env.ACCESS_EXPIRE
   })
   return result
}

const verifyAccessToken = (token) => {
   const result = jwt.verify(token, process.env.ACCESS_SECRET)
   return result
}

const generateRefreshToken = (payload) => {
   const result = jwt.sign(payload, process.env.REFRESH_SECRET, {
      expiresIn: process.env.REFRESH_EXPIRE
   })

   return result
}

const verifyRefreshToken = (token) => {
   const result = jwt.verify(token, process.env.REFRESH_SECRET)
   return result
}

module.exports = {
   generateAccessToken, generateRefreshToken, verifyAccessToken, verifyRefreshToken
}