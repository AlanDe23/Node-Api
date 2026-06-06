const Menu = require("../models/Menu")

    async function createmenu(req, res) {
    try {
        const menu = new Menu(req.body)
        const menuStored = await menu.save()

        res.status(200).send(menuStored)
    } catch (error) {
        res.status(500).send({ message: "Error al crear menu " })
    }
}


async function getmenu(req , res ) {
    const {active } = req.query
    
      let response = null 
      if (active === undefined) {
        response = await Menu.find().sort({order: "asc"})
      } else {
        response = await Menu.find({ active }).sort({order: "asc"})
      }

      if(!response){
        res.status(400).send({msg: "no se a encontrado ningun menu "})
      }else {
        res.status(200).send(response)
      }
}



async function updateMenu(req, res) {
    try {
        const { id } = req.params
        const data = req.body

        const menuUpdated = await Menu.findByIdAndUpdate(id, data, {
            new: true,
            runValidators: true
        })

        if (!menuUpdated) {
            return res.status(404).send({ message: "Menú no encontrado" })
        }

        res.status(200).send(menuUpdated)

    } catch (error) {
        console.error(error)
        res.status(500).send({ message: "Error al actualizar el menú" })
    }
}

async function deleteMenu(req , res ) {
  try {
     const { id } = req.params
 
     const MenuDeleted = await Menu.findByIdAndDelete(id)
 
     if (!MenuDeleted) {
       return res.status(404).send({ msg: "menu  no encontrado" })
     }
 
     res.status(200).send({
       msg: "Menu eliminado correctamente",
       Menu: MenuDeleted
     })
 
   } catch (error) {
     res.status(400).send({ msg: "Error al eliminar menu " })
   }
}


module.exports = {
    createmenu ,
    getmenu,
    updateMenu,
    deleteMenu

}