const { getDB } = require("../db");
const bcrypt = require("bcrypt");
const nodemailer = require("nodemailer");
const {
  createOrUpdateReset,
  findReset,
  deleteReset,
} = require("../models/PasswordReset");

const transporter = nodemailer.createTransport({
  host: process.env.SMTP_HOST,
  port: process.env.SMTP_PORT,
  secure: false, // true for 465, false for 587
  auth: {
    user: process.env.SMTP_USER,
    pass: process.env.SMTP_PASS,
  },
});

async function forgotPasswordAdmin(req, res) {
  const { email } = req.body;
  if (!email) return res.status(400).json({ message: "Email is required" });

  const db = getDB();
  const admin = await db.collection("admins").findOne({ email });
  if (!admin) return res.status(404).json({ message: "Email not found" });

  const code = Math.floor(100000 + Math.random() * 900000); 
  const expiresAt = new Date(Date.now() + 10 * 60 * 1000); 

  await createOrUpdateReset(email, code, expiresAt);

  try {
    await transporter.sendMail({
      from: process.env.SMTP_FROM,
      to: email,
      subject: "Admin Password Reset Code - TU Alumni Plus",
      text: `Your admin password reset code is: ${code}. It expires in 10 minutes.`,
    });

    res.json({ message: "Password reset code sent to your email" });
  } catch (err) {
    console.error("Error sending reset email:", err);
    res.status(500).json({ message: "Failed to send email" });
  }
}

async function verifyCodeAdmin(req, res) {
  const { email, code } = req.body;
  if (!email || !code)
    return res.status(400).json({ message: "Email and code required" });

  const record = await findReset(email, code);
  if (!record) return res.status(400).json({ message: "Invalid code" });
  if (record.expiresAt < new Date())
    return res.status(400).json({ message: "Code expired" });

  res.json({ message: "Code verified" });
}

async function resetPasswordAdmin(req, res) {
  const { email, code, newPassword } = req.body;
  if (!email || !code || !newPassword)
    return res
      .status(400)
      .json({ message: "Email, code, and new password are required" });

  const record = await findReset(email, code);
  if (!record) return res.status(400).json({ message: "Invalid code" });
  if (record.expiresAt < new Date())
    return res.status(400).json({ message: "Code expired" });

  const hashedPassword = await bcrypt.hash(newPassword, 10);
  await getDB()
    .collection("admins")
    .updateOne({ email }, { $set: { password: hashedPassword } });
  await deleteReset(email);

  res.json({ message: "Password reset successful" });
}

module.exports = {
  forgotPasswordAdmin,
  verifyCodeAdmin,
  resetPasswordAdmin,
};
