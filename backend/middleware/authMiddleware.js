import jwt from "jsonwebtoken";
import dotenv from "dotenv";

dotenv.config();


// Unified Authentication Middleware
export const authMiddleware = (req, res, next) => {
  try {
  const authHeader = req.headers["authorization"];
  if (!authHeader?.startsWith("Bearer ")) {
    return res.status(401).json({ message: "Authorization token missing or malformed" });
  }


  const token = authHeader.split(" ")[1];


    // Verify the token
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    // Ensure essential fields exist in the token
    if (!decoded.id) {
      return res.status(400).json({ message: "Token missing user ID" });
    }

    // Attach user data to request
    req.user = {
      id: decoded.id,
      email: decoded.email,
      role: decoded.role,
    };

    next();
  } catch (error) {
    if (error.name === "TokenExpiredError") {
      return res.status(401).json({ message: "Token has expired, please log in again" });
    }
    return res.status(403).json({ message: "Invalid or expired token" });
  }
};
