// utils/sendOTP.js
const nodemailer = require("nodemailer");

async function sendOTP(email, otp) {
  let transporter = nodemailer.createTransport({
    service: "gmail", // or use SMTP provider
    auth: {
      user: process.env.EMAIL_USER,
      pass: process.env.EMAIL_PASS,
    },
  });

  await transporter.sendMail({
    from: `"Your App" <${process.env.EMAIL_USER}>`,
    to: email,
    subject: "Your OTP Code",
    text: `Your OTP is ${otp}. It will expire in 5 minutes.`,
  });
}

module.exports = { sendOTP };
