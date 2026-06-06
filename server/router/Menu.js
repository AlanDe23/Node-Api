const express = require("express")
const MenuControllers = require("../Controllers/Menu")
const  md_auth =   require("../middleware/Authenticated")


const api = express.Router();

api.post("/menu" , [md_auth.asureAuth] , MenuControllers.createmenu)
api.get("/menus"  , MenuControllers.getmenu)
api.patch("/menu/:id" , md_auth.asureAuth ,MenuControllers.updateMenu )
api.delete("/menu/delete/:id" , md_auth.asureAuth , MenuControllers.deleteMenu)
module.exports = api



