const express = require("express");
const route = express.Router();
const {
  RegisterController,
  LoginController,
} = require("../../../controller/authController");

route.post("/register", RegisterController);
route.post("/login", LoginController);

module.exports = route;
