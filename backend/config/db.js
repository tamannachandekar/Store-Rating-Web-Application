import { Sequelize } from "sequelize";
import dotenv from "dotenv";

dotenv.config();

export const sequelize = new Sequelize(
  process.env.DB_NAME || "store_rating_app",
  process.env.DB_USER || "root",
  process.env.DB_PASSWORD || "#Tanu@0824",
  {
    host: process.env.DB_HOST,
    dialect: "mysql",
  }
);

// Test the database connection
export const connectDB = async () => {
  try {
    await sequelize.authenticate();
    console.log("Database connected successfully!");
  } catch (error) {
    console.error("Unable to connect to the database:", error);
    process.exit(1);
  }
};
