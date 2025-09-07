import express from "express";
import { signup, login, updatePassword } from "../controllers/authController.js";
import { authMiddleware } from "../middleware/authMiddleware.js";


const router = express.Router();


// Public routes
router.post("/signup", signup);
router.post("/login", login);

// Protected route: Update password
router.put("/update-password", authMiddleware, updatePassword);

export default router;

// Public routes

// Signup route
// router.post("/signup", async (req, res) => {
//   const { name, email, password, role } = req.body;

//   if (!name || !email || !password || !role) {
//     return res.status(400).json({ message: "All fields are required" });
//   }

//   try {
//     // Check if email already exists
//     const existingUser = await User.findOne({ where: { email } });
//     if (existingUser) {
//       return res.status(400).json({ message: "User already exists" });
//     }

//     const newUser = await User.create({ name, email, password, role });

//     res.status(201).json({ message: "Signup successful", user: newUser });
//   } catch (err) {
//     console.error("Signup error:", err);
//     res.status(500).json({ message: "Server error" });
//   }
// });
