// routes/storeOwnerRoutes.js
import express from "express";
import { getDashboard } from "../controllers/storeOwnerController.js";
import { authMiddleware } from "../middleware/authMiddleware.js";
import { roleMiddleware } from "../middleware/roleMiddleware.js";

const router = express.Router();

// All store owner routes require: authenticated + role = store_owner
router.use(authMiddleware, roleMiddleware(["store_owner"]));

// Dashboard
router.get("/dashboard", getDashboard);

export default router;
