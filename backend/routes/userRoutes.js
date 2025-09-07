import express from "express";
import { getStores, submitRating, updatePassword } from "../controllers/userController.js";
import { authMiddleware } from "../middleware/authMiddleware.js";
import { roleMiddleware } from "../middleware/roleMiddleware.js";


const router = express.Router();
// router.post("/stores/:storeId/rate", authMiddleware, rateStore);

// All routes require authentication and normal_user role
router.use(authMiddleware, roleMiddleware(["user"]));

// Store routes
// router.get("/stores", getStores);
router.get("/stores", authMiddleware, roleMiddleware(["user"]), getStores);
router.post("/stores/:storeId/rate",submitRating);
router.put("/update-password", updatePassword);

export default router;

// export const getStores = async (req, res) => {
//   try {
//     const stores = await Store.find(); // fetch all stores
//     res.status(200).json(stores);
//   } catch (error) {
//     res.status(500).json({ message: "Error fetching stores", error });
//   }
// };

// /**
//  * Search stores by name (query param: ?query=storeName)
//  */
// export const searchStores = async (req, res) => {
//   try {
//     const { query } = req.query; // ?query=something
//     if (!query) return res.status(400).json({ message: "Query is required" });

//     const stores = await Store.find({ name: { $regex: query, $options: "i" } });
//     res.status(200).json(stores);
//   } catch (error) {
//     res.status(500).json({ message: "Error searching stores", error });
//   }
// };

// /**
//  * Submit a rating for a store
//  */
// export const submitRating = async (req, res) => {
//   try {
//     const { storeId } = req.params;
//     const { rating } = req.body;
//     const userId = req.user._id; // set by authMiddleware

//     // Check if user already rated this store
//     const existingRating = await Rating.findOne({ store: storeId, user: userId });
//     if (existingRating) {
//       return res.status(400).json({ message: "You already rated this store" });
//     }

//     const newRating = await Rating.create({
//       store: storeId,
//       user: userId,
//       rating
//     });

//     res.status(201).json(newRating);
//   } catch (error) {
//     res.status(500).json({ message: "Error submitting rating", error });
//   }
// };

// /**
//  * Update a rating for a store
//  */
// export const updateRating = async (req, res) => {
//   try {
//     const { storeId } = req.params;
//     const { rating } = req.body;
//     const userId = req.user._id; // set by authMiddleware

//     const existingRating = await Rating.findOne({ store: storeId, user: userId });
//     if (!existingRating) {
//       return res.status(404).json({ message: "Rating not found" });
//     }

//     existingRating.rating = rating;
//     await existingRating.save();

//     res.status(200).json(existingRating);
//   } catch (error) {
//     res.status(500).json({ message: "Error updating rating", error });
//   }
// };
