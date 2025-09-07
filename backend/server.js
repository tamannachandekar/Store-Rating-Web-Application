// server.js
import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import { connectDB, sequelize } from "./config/db.js";

import authRoutes from "./routes/authRoutes.js";
import adminRoutes from "./routes/adminRoutes.js";
import userRoutes from "./routes/userRoutes.js";
import storeOwnerRoutes from "./routes/storeOwnerRoutes.js";


dotenv.config();
const app = express();

app.use(express.json()); // <-- parses JSON request bodies

// Middleware
app.use(cors({
  origin: "http://localhost:3000", // frontend URL
  methods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
  credentials: true,               // ✅ allow cookies/credentials
}));


app.use(express.urlencoded({ extended: true })); // <-- parses form data

// Routes
app.use("/api/auth", authRoutes);
app.use("/api/admin", adminRoutes);
app.use("/api/user", userRoutes);
app.use("/api/store_owner", storeOwnerRoutes);

// Start server
const startServer = async () => {
  try {
    await connectDB();
    await sequelize.sync();
    console.log("✅ Database synced successfully");

    await sequelize.sync();
    console.log("✅ Database synced successfully");

    const PORT = process.env.PORT || 5001;

    app.listen(PORT, () =>
      console.log(`🚀 Server running on http://localhost:${PORT}`)
    );
  } catch (error) {
    console.error("❌ Server startup failed:", error);
    process.exit(1);
  }
};

startServer();

