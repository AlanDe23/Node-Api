const express = require("express")
const AuthController = require("../Controllers/auth")


const Api = express.Router();

Api.post("/auth/register",AuthController.register);
Api.post("/auth/login",AuthController.login)
Api.post("/auth/refres_access_token",AuthController.refreshAccesstoken)

module.exports = Api