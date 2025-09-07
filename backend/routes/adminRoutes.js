import express from "express";
import { getAdminDashboard, addStore, addUser } from "../controllers/adminController.js";
import { authMiddleware } from "../middleware/authMiddleware.js";
import { roleMiddleware } from "../middleware/roleMiddleware.js";

const router = express.Router();

// Only admin can access these routes
router.use(authMiddleware, roleMiddleware(["admin"]));

router.get("/dashboard", getAdminDashboard);
router.post("/stores", addStore);
router.post("/users", addUser);

export default router;
