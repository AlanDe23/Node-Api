const express = require("express")
const Usercontroller = require("../Controllers/User")
const md_auth = require("../middleware/Authenticated")
const  multiparty = require("connect-multiparty")


const md_upload = multiparty({uploadDir:"./uploads/avatar"})
const Api = express.Router()


Api.get("/user/me",[md_auth.asureAuth] ,Usercontroller.getme)
Api.get("/users" ,[md_auth.asureAuth] ,Usercontroller.getUsers)
Api.post("/user",[md_auth.asureAuth , md_upload] , Usercontroller.createuser)
Api.patch("/user/:id", [md_auth.asureAuth ,  md_upload] , Usercontroller.updateUser)
Api.delete("/user/:id" , [md_auth.asureAuth , Usercontroller.deleteUser])

module.exports = Api