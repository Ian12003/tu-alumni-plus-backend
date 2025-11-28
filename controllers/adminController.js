const { createAdmin, findAdminByEmail } = require("../models/Admin");
const jwt = require("jsonwebtoken");
const bcrypt = require("bcrypt");


async function registerAdmin(req, res) {
  try {
    const { name, email, password } = req.body;

    if (!name || !email || !password) {
      return res.status(400).json({ message: "All fields are required" });
    }
    const existingAdmin = await findAdminByEmail(email);
    if (existingAdmin) {
      return res.status(400).json({ message: "Admin already exists" });
    }
    await createAdmin({ name, email, password });
    return res.status(201).json({ message: "Admin registered successfully" });

  } catch (err) {
    console.error("Admin registration error:", err);
    return res.status(500).json({ message: "Error registering admin" });
  }
}

async function loginAdmin(req, res) {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({ message: "Email and password are required" });
    }

    const admin = await findAdminByEmail(email);
    if (!admin) {
      return res.status(401).json({ message: "Invalid email or password" });
    }

    const isMatch = await bcrypt.compare(password, admin.password);
    if (!isMatch) {
      return res.status(401).json({ message: "Invalid email or password" });
    }

    const { password: _, ...adminWithoutPassword } = admin;

    const token = jwt.sign(
      { id: admin._id, email: admin.email },
      process.env.JWT_SECRET ,
      { expiresIn: "7h" }
    );

    return res.status(200).json({
      message: "Login successful",
      admin: adminWithoutPassword,
      token: token,
    });

  } catch (err) {
    console.error("Admin login error:", err);
    return res.status(500).json({ message: "Error logging in admin" });
  }
}

module.exports = { registerAdmin, loginAdmin };
