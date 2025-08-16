const bcrypt = require("bcrypt");
const User = require("../models/User");

async function RegisterController(req, res) {
  const { name, email, password, phone, role } = req.body;
  // they checking user name email password field empty or fill
  if (!name || !email || !password) {
    return res.status(400).json({ message: "require to fill all field" });
  }

  //Double email checking
  const existUser = await User.find({ email });
  if (existUser.length > 0) {
    return res.send("email already exited");
  }
  // bcrypt hash here password hashing function working and store user data on userData
  bcrypt.hash(password, 10, async function (err, hash) {
    let userData = new User({
      name,
      email,
      password: hash,
    });

    userData.save(); // save this userData all data on mongodb
    res.status(200).json({
      message: "complete registration",
      userData,
    });
  });
}

async function LoginController(req, res) {
  const { email, password } = req.body;

  const existUser = await User.findOne({ email });
  // existing user checking if not exit this code return this message
  if (!existUser) {
    return res.status(404).json({ message: "user not found" });
  }

  // bcrypt has password checking hear and store bcrypt password on matchPassword
  const matchPassword = await bcrypt.compare(password, existUser.password);
  // has password checking if not exit this code return this message
  if (!matchPassword) {
    return res.status(401).json({ message: "password not match" });
  }
  // If user is admin then login is successful if user is not admin than user can't login
  if (existUser.role === "admin") {
    return res.status(200).json({ message: "login successful", existUser });
  } else {
    return res.status(403).json({ message: "only admin can access" });
  }
}

module.exports = { RegisterController, LoginController };
