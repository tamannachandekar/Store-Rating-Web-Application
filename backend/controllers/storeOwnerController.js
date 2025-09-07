import User from "../models/User.js";
import Store from "../models/Store.js";
import Rating from "../models/Rating.js";
import bcrypt from "bcryptjs";
import { sequelize } from "../config/db.js";



export const submitRating = async (req, res) => {
  try {
    const { rating } = req.body;
    const storeId = req.params.id;
    const userId = req.user.id;

    if (!rating || rating < 1 || rating > 5) {
      return res.status(400).json({ message: "Rating must be 1–5" });
    }

    await sequelize.query(
      "INSERT INTO ratings (store_id, user_id, rating) VALUES (?, ?, ?) ON DUPLICATE KEY UPDATE rating = ?",
      { replacements: [storeId, userId, rating, rating] }
    );

    return res.json({ message: "Rating submitted successfully" });
  } catch (err) {
    console.error("Rating error:", err);
    return res.status(500).json({ message: "Internal server error" });
  }
};

// 🔑 Update password
export const updatePassword = async (req, res) => {
  try {
    const { oldPassword, newPassword } = req.body;
    const user = await User.findByPk(req.user.id);

    const match = await bcrypt.compare(oldPassword, user.password);
    if (!match) return res.status(400).json({ message: "Old password incorrect" });

    const hashedPassword = await bcrypt.hash(newPassword, 10);
    user.password = hashedPassword;
    await user.save();

    res.json({ message: "Password updated successfully" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// 📊 Dashboard: list of users + avg rating
export const getDashboard = async (req, res) => {
  try {
    const stores = await Store.findAll({
      where: { owner_id: req.user.id },
      include: [{ model: Rating, include: [User] }],
    });

    const data = stores.map((store) => {
      const ratings = store.Ratings.map((r) => r.rating);
      const avgRating = ratings.length ? ratings.reduce((a, b) => a + b, 0) / ratings.length : 0;

      const ratingUsers = store.Ratings.map((r) => ({
        userId: r.User.id,
        name: r.User.name,
        email: r.User.email,
        rating: r.rating,
      }));

      return { store: store.name, avgRating, ratingUsers };
    });

    res.json(data);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
