import User from "./User.js";
import Store from "./Store.js";
import Rating from "./Rating.js";

// Associations
User.hasMany(Rating, { foreignKey: "user_id" });
Rating.belongsTo(User, { foreignKey: "user_id" });

Store.hasMany(Rating, { foreignKey: "store_id" });
Rating.belongsTo(Store, { foreignKey: "store_id" });

export { User, Store, Rating };