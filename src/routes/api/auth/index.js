const express = require("express");
const route = express.Router();
const {
  RegisterController,
  LoginController,
  VerifyOTPController,
} = require("../../../controller/authController");

route.post("/register", RegisterController);
route.post("/login", LoginController);
route.post("/verify-otp", VerifyOTPController);

module.exports = route;
