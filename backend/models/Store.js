import { DataTypes } from "sequelize";
import { sequelize } from "../config/db.js";
import Rating from "./Rating.js";
import User from "./User.js";

const Store = sequelize.define("Store", {
  id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
  name: {type: DataTypes.STRING(60),allowNull: false, },
  email: {type: DataTypes.STRING,unique: true,},
  address: {type: DataTypes.STRING(400),},
},
{
  timestamps: false, // ✅ Disable createdAt and updatedAt
  tableName: "Stores", 
  freezeTableName: true,// optional if table name differs
});


export default Store;
