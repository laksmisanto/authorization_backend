const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const User = require("../models/User");
const { sendOTP } = require("../utils/sendOTP"); // function for sending OTP

/*========================== Start Registration controller backend system ==========================*/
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

/*========================== Start login controller backend system ==========================*/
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
  // Generate OTP
  const otp = Math.floor(100000 + Math.random() * 900000).toString();
  existUser.otp = otp;
  existUser.otpExpires = Date.now() + 5 * 60 * 1000; // valid for 5 minutes
  await existUser.save();

  // Send OTP (email or SMS)
  await sendOTP(existUser.email, otp);

  return res.status(200).json({
    message: "OTP sent to your email. Verify OTP to continue.",
    email: existUser.email,
  });
}

/*====================Verify otp controller function start====================*/

async function VerifyOTPController(req, res) {
  // const { email, otp } = req.body;
  return res.status(200).json(req.body);
  /*
  const user = await User.findOne({ email });
  if (!user) return res.status(404).json({ message: "user not found" });

  if (user.role !== "admin") {
    return res.status(403).json({ message: "only admin requires OTP" });
  }

  // OTP check
  if (user.otp !== otp || Date.now() > user.otpExpires) {
    return res.status(400).json({ message: "invalid or expired OTP" });
  }

  // ✅ Clear OTP
  user.otp = undefined;
  user.otpExpires = undefined;
  await user.save();

  // ✅ Generate JWT Token
  const token = jwt.sign(
    { id: user._id, email: user.email, role: user.role },
    process.env.JWT_SECRET,
    { expiresIn: "1h" } // token valid for 1 hour
  );

  return res.status(200).json({
    message: "Admin login successful",
    token, // 🔹 Send token to client
    user: { id: user._id, name: user.name, email: user.email, role: user.role },
  });

*/
}

module.exports = { RegisterController, LoginController, VerifyOTPController };
