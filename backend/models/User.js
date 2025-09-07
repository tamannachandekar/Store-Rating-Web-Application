import { DataTypes } from "sequelize";
import { sequelize } from "../config/db.js";

const User = sequelize.define(
  "User",
  {
    id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
    username: { type: DataTypes.STRING(30), allowNull: false },
    email: { type: DataTypes.STRING, allowNull: false, unique: true },
    password: { type: DataTypes.STRING, allowNull: false },
    address: { type: DataTypes.STRING(400) },
    role: { type: DataTypes.ENUM("admin", "user", "store_owner"), defaultValue: "user" },
  },
  {
    timestamps: false, // ✅ Disable timestamps
    tableName: "Users",
    freezeTableName: true,
  }
);

export default User;
