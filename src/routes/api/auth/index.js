const express = require("express");
const route = express.Router();
const RegisterController = require("../../../controller/authController");

route.post("/register", RegisterController);

module.exports = route;
