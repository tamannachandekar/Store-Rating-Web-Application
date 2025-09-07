import { DataTypes } from "sequelize";
import { sequelize } from "../config/db.js";


const Rating = sequelize.define(
  "Rating",
  {
    id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
    rating: { type: DataTypes.INTEGER, allowNull: false },
    user_id: { type: DataTypes.INTEGER, allowNull: false },
    store_id: { type: DataTypes.INTEGER, allowNull: false },
  },
  {
    timestamps: false,
    tableName: "Ratings",
    freezeTableName: true,
  }
);


export default Rating;
