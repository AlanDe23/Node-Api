const bcrypt = require("bcryptjs")
const User = require("../models/User")
const jwtUtil = require("../utils/jwt.js")

async function register(req, res) {
  try {
    const { firstname, lastname, email, password } = req.body

    if (!email) {
      return res.status(400).send({ msg: "El Email es obligatorio" })
    }

    if (!password) {
      return res.status(400).send({ msg: "El password es obligatorio" })
    }

    const salt = bcrypt.genSaltSync(10)
    const hashPassword = bcrypt.hashSync(password, salt)

    const user = new User({
      firstname,
      lastname,
      email: email.toLowerCase(),
      password: hashPassword,
      role: "user",
      active: false,
    })

    const userStored = await user.save()

    return res.status(200).send(userStored)

  } catch (error) {
    return res.status(500).send({ msg: "Error al crear usuario", error })
  }
}

async function login(req, res) {
  try {
    const { email, password } = req.body

    if (!email) {
      return res.status(400).send({ msg: "El email es obligatorio" })
    }

    if (!password) {
      return res.status(400).send({ msg: "El password es obligatorio" })
    }

    const emailLowerCase = email.toLowerCase()

    const userStored = await User.findOne({ email: emailLowerCase })

    if (!userStored) {
      return res.status(404).send({ msg: "Usuario no encontrado" })
    }

    bcrypt.compare(password, userStored.password, (bcryptError, check) => {

      if (bcryptError) {
        return res.status(500).send({ msg: "Error del servidor" })
      }

      if (!check) {
        return res.status(400).send({ msg: "Password incorrecto" })
      }

      if (!userStored.active) {
        return res.status(401).send({ msg: "Usuario no autorizado" })
      }


      return res.status(200).send({
      access: jwtUtil.CreateAccessToken(userStored),
      refres: jwtUtil.createRefreshToken(userStored)

      })

    })

  } catch (error) {
    console.error(error)
    return res.status(500).send({ msg: "Error del servidor" })
  }
}


async function refreshAccesstoken(req, res) {
  try {
    const { token } = req.body
    if (!token) {
      return res.status(400).send({ msg: "Token requerido" })
    }

    const decoded = jwtUtil.verifyRefreshToken(token)

    const userStored = await User.findById(decoded.user_id)
    if (!userStored) {
      return res.status(404).send({ msg: "Usuario no encontrado" })
    }

    return res.status(200).send({
      accessToken: jwtUtil.CreateAccessToken(userStored),
    })

  } catch (error) {
    console.error("JWT ERROR =>", error.message)
    return res.status(401).send({ msg: "Token expirado o inválido" })
  }
}




module.exports = {
  register,
  login ,
  refreshAccesstoken
}
