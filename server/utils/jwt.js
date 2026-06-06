const jwt = require("jsonwebtoken")

const ACCESS_SECRET = process.env.JWT_ACCESS_SECRET
const REFRESH_SECRET = process.env.JWT_REFRESH_SECRET 

function CreateAccessToken(user) {
  return jwt.sign(
    { token_type: "access", user_id: user._id },
    ACCESS_SECRET,
    { expiresIn: "3h" }
  )
}

function createRefreshToken(user) {
  return jwt.sign(
    { token_type: "refresh", user_id: user._id },
    REFRESH_SECRET,
    { expiresIn: "30d" }
  )
}

function verifyRefreshToken(token) {
  return jwt.verify(token, REFRESH_SECRET)
}

function verifyAccessToken(token) {
  return jwt.verify(token, ACCESS_SECRET)
}

module.exports = {
  CreateAccessToken,
  createRefreshToken,
  verifyRefreshToken,
  verifyAccessToken
}
