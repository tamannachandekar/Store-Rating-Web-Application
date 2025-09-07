// backend/controllers/userController.js
import { sequelize } from "../config/db.js";
import { User, Store, Rating } from "../models/index.js";
import bcrypt from "bcryptjs";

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

// 📋 Get all stores with user ratings



export const getStores = async (req, res) => {
  try {
    const userId = req.user.id;

    const stores = await Store.findAll({
      include: [
        {
          model: Rating,
          where: { user_id: userId },
          required: false, // include even if user hasn't rated
          attributes: ["rating", "user_id"],
        },
      ],
    });

    // Map stores
    const formattedStores = stores.map((store) => {
      const ratings = store.Ratings || [];
      const avgRating =
        ratings.length > 0
          ? ratings.reduce((sum, r) => sum + r.rating, 0) / ratings.length
          : null;
      const userRatingObj = ratings.find((r) => r.user_id === userId);

      return {
        id: store.id,
        name: store.name,
        address: store.address,
        avgRating,
        userRating: userRatingObj?.rating || null,
      };
    });

    res.json(formattedStores);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error", error: err.message });
  }
};

// ⭐ Submit or update rating
export const submitRating = async (req, res) => {
  try {
    const userId = req.user.id; // Make sure auth middleware sets this
    const storeId = req.params.storeId; // URL param should be /user/stores/:storeId/rate
    const { rating } = req.body;

    if (!rating || rating < 1 || rating > 5) {
      return res.status(400).json({ message: "Rating must be between 1 and 5" });
    }

    // Check if the rating already exists
    let existing = await Rating.findOne({
      where: { user_id: userId, store_id: storeId },
    });

    if (existing) {
      existing.rating = rating;
      await existing.save();
      return res.json({ message: "Rating updated", rating: existing.rating });
    }

    // Create a new rating
    const newRating = await Rating.create({
      user_id: userId,
      store_id: storeId,
      rating,
    });

    return res.status(200).json({ message: "Rating submitted", rating: newRating.rating });
  } catch (err) {
    console.error("Submit rating error:", err);
    return res.status(500).json({ message: "Server error", error: err.message });
  }
};


export const rateStore = async (req, res) => {
  try {
    const userId = req.user.id;
    const storeId = req.params.storeId; // must match route
    const { rating } = req.body;

    if (!rating || rating < 1 || rating > 5) {
      return res.status(400).json({ message: "Rating must be between 1 and 5" });
    }

    // Check if user already rated this store
    const existing = await Rating.findOne({
      where: { user_id: userId, store_id: storeId },
    });

    if (existing) {
      existing.rating = rating;
      await existing.save();
      return res.json({ message: "Rating updated", rating: existing.rating });
    }

    const newRating = await Rating.create({
      rating,
      store_id: storeId,
      user_id: userId,
    });

    res.json({ message: "Rating submitted", rating: newRating.rating });
  } catch (err) {
    console.error("Submit rating error:", err);
    res.status(500).json({ message: "Failed to submit rating", error: err.message });
  }
};
