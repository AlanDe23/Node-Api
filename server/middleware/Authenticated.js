const jwt = require("../utils/jwt")

const asureAuth = (req, res, next) => {
  const authHeader = req.headers.authorization

  if (!authHeader) {
    return res.status(403).json({
      message: "No se ha enviado el token"
    })
  }

  const token = authHeader.split(" ")[1]

  if (!token) {
    return res.status(401).json({
      message: "Formato de token incorrecto"
    })
  }

  try {
    const payload = jwt.verifyAccessToken(token)

    const currentDate = Date.now() / 1000

    if (payload.exp <= currentDate) {
      return res.status(401).json({
        message: "El token ha expirado"
      })
    }

    req.user = payload
    next()

  } catch (error) {
    console.log("JWT ERROR:", error.message)
    return res.status(401).json({
      message: "Token inválido o expirado"
    })
  }
}

module.exports = {
  asureAuth
}
