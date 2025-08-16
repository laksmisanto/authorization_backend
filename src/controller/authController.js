const bcrypt = require("bcrypt");
const User = require("../models/User");

async function RegisterController(req, res) {
  const { name, email, password, phone, role } = req.body;

  if (!name || !email || !password) {
    return res.status(400).json({ message: "require to fill all field" });
  }

  //Double email checking
  const existUser = await User.find({ email });
  if (existUser.length > 0) {
    return res.send("email already exited");
  }

  bcrypt.hash(password, 10, async function (err, hash) {
    let userData = new User({
      name,
      email,
      password: hash,
    });
    userData.save();
    res.json({
      message: "complete registration",
      userData,
    });
  });
}

module.exports = RegisterController;
