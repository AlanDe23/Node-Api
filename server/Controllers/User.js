const bcrypt = require("bcryptjs")
const User = require("../models/User")
const image = require("../utils/image")


async function getme(req , res ){
    const {user_id} = req.user 

    const response = await User.findById(user_id)

        if(!response){
            res.status(400).send({msg : "no se ha encontrado usuario "})
        }else {
            res.status(200).send(response)
        }

    

}


async function getUsers(req, res) {
  const { active } = req.query
  let response = null 

  if (active === undefined) {
    response = await User.find()
  } else {
    response = await User.find({ active })
  }

  res.status(200).json(response)
}


async function createuser( req , res ){
const {password} = req.body
const salt = bcrypt.genSaltSync(10)
const haspassword = bcrypt.hashSync(  password , salt)

const user = new User({...req.body, active: false , password : haspassword})

if(req.files.avatar){
    const imagepath = image.getFilepath(req.files.avatar)
    user.avatar = imagepath
}

try {
  const userStored = await user.save();
  res.status(201).send(userStored);
} catch (error) {
  res.status(400).send({ msg: "Error al crear usuario" });
}
}

async function updateUser(req, res) {
  try {
    const { id } = req.params
    const userData = req.body

    if(userData.password){
      const salt = bcrypt.genSaltSync(10)
      const  hashpassword = bcrypt.hashSync(userData.password , salt)
      userData.password = hashpassword
      }else {
        delete userData.password
      }

      if(req.files.avatar){
       const imagepath = image.getFilepath( req.files.avatar)
        userData.avatar = imagepath
       
      }

    const userUpdated = await User.findByIdAndUpdate(
      id,
      userData,
      { new: true }
    )

    if (!userUpdated) {
      return res.status(404).send({ msg: "Usuario no encontrado" })
    }

    res.status(200).send({
      msg: "Usuario actualizado correctamente",
      user: userUpdated
    })

  } catch (error) {
    res.status(400).send({ msg: "Error al actualizar usuario" })
  }
}


async function deleteUser(req, res) {
  try {
    const { id } = req.params

    const userDeleted = await User.findByIdAndDelete(id)

    if (!userDeleted) {
      return res.status(404).send({ msg: "Usuario no encontrado" })
    }

    res.status(200).send({
      msg: "Usuario eliminado correctamente",
      user: userDeleted
    })

  } catch (error) {
    res.status(400).send({ msg: "Error al eliminar usuario" })
  }
}




module.exports = {
    getme,
    getUsers,
    createuser,
    updateUser,
    deleteUser
}

