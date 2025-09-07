import User from "../models/User.js";
import Store from "../models/Store.js";
import Rating from "../models/Rating.js";
import bcrypt from "bcryptjs";

// Get admin dashboard stats
export const getAdminDashboard = async (req, res) => {
  try {
    const totalUsers = await User.count();
    const totalStores = await Store.count();
    const totalRatings = await Rating.count();

    res.json({ totalUsers, totalStores, totalRatings });
  } catch (err) {
    res.status(500).json({ message: "Server error", error: err.message });
  }
};

// Add new store
export const addStore = async (req, res) => {
  try {
    const { name, address } = req.body;
    const store = await Store.create({ name, address });
    res.status(201).json({ message: "Store added successfully", store });
  } catch (err) {
    res.status(500).json({ message: "Server error", error: err.message });
  }
};

// Add new user
export const addUser = async (req, res) => {
  try {
    const { username, email, password, role } = req.body;

    const hashedPassword = await bcrypt.hash(password, 10);

    const user = await User.create({
      username,
      email,
      password: hashedPassword,
      role: role || "user",
    });

    res.status(201).json({ message: "User added successfully", user });
  } catch (err) {
    res.status(500).json({ message: "Server error", error: err.message });
  }
};
