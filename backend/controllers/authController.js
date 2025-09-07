// backend/controllers/authController.js
import { sequelize } from "../config/db.js";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import dotenv from "dotenv";
import { User } from "../models/index.js";

dotenv.config();

const JWT_SECRET = process.env.JWT_SECRET || "supersecretkey";
// ---------------------------
// Signup (Normal User / Admin / Store Owner)
// ---------------------------
export const signup = async (req, res) => {
  try {
    const { name, email, address, password, role } = req.body; // destructure role

    // Check if all fields are provided
    if (!name || !email || !address || !password || !role) {
      return res.status(400).json({ message: "All fields are required" });
    }

    // ✅ Validate role
    const allowedRoles = ["admin", "user", "store_owner"];
    if (!allowedRoles.includes(role)) {
      return res.status(400).json({ message: "Invalid role" });
    }

    // Validate inputs (optional)
    if (name.length < 2 || name.length > 60) {
      return res.status(400).json({ message: "Name must be 2–60 chars" });
    }

    if (address.length > 400) {
      return res.status(400).json({ message: "Address too long" });
    }

    if (!/^(?=.*[A-Z])(?=.*[!@#$%^&*])(?=.{8,16})/.test(password)) {
      return res.status(400).json({
        message: "Password must be 8–16 chars, include 1 uppercase & 1 special char",
      });
    }

    // Check if email exists
    const [existing] = await sequelize.query(
      "SELECT * FROM users WHERE email = ?",
      { replacements: [email], type: sequelize.QueryTypes.SELECT }
    );

    if (existing) {
      return res.status(400).json({ message: "Email already registered" });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    await sequelize.query(
      "INSERT INTO users (name, email, password, address, role) VALUES (?, ?, ?, ?, ?)",
      { replacements: [name, email, hashedPassword, address, role] }
    );

    return res.status(201).json({ message: "User registered successfully" });
  } catch (err) {
    console.error("Signup error:", err);
    return res.status(500).json({ message: "Internal server error" });
  }
};


// ---------------------------
// Login (All roles)
// ---------------------------
export const login = async (req, res) => {
  const { email, password } = req.body;
  try {
    const [user] = await sequelize.query(
      "SELECT * FROM users WHERE email = ?",
      { replacements: [email], type: sequelize.QueryTypes.SELECT }
    );

    if (!user) return res.status(400).json({ message: "Invalid credentials" });

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) return res.status(400).json({ message: "Invalid credentials" });

    const token = jwt.sign(
      { id: user.id, email: user.email, role: user.role },
      process.env.JWT_SECRET,
      { expiresIn: "1d" }
    );

    res.json({ token, role: user.role, name: user.name });
  } catch (err) {
    console.error("Login error full:", err);
    return res.status(500).json({ message: "Server error", error: err.message });
  }
};

// ---------------------------
// Update Password (All roles)
// ---------------------------
export const updatePassword = async (req, res) => {
  try {
    const userId = req.user.id;
    const { oldPassword, newPassword } = req.body;

    if (!oldPassword || !newPassword) {
      return res.status(400).json({ message: "Old and new password required" });
    }

    if (!/^(?=.*[A-Z])(?=.*[!@#$%^&*])(?=.{8,16})/.test(newPassword)) {
      return res.status(400).json({
        message: "New password must be 8–16 chars, include 1 uppercase and 1 special character",
      });
    }

    const [user] = await sequelize.query(
      "SELECT * FROM users WHERE id = ?",
      { replacements: [userId], type: sequelize.QueryTypes.SELECT }
    );

    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    const validPassword = await bcrypt.compare(oldPassword, user.password);
    if (!validPassword) {
      return res.status(400).json({ message: "Old password is incorrect" });
    }

    const hashedPassword = await bcrypt.hash(newPassword, 10);

    await sequelize.query(
      "UPDATE users SET password = ? WHERE id = ?",
      { replacements: [hashedPassword, userId] }
    );

    return res.json({ message: "Password updated successfully" });
  } catch (err) {
    console.error("Update password error:", err);
    return res.status(500).json({ message: "Internal server error" });
  }
};
