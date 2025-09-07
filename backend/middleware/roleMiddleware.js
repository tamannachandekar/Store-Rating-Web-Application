export const roleMiddleware = (roles = []) => {
  return (req, res, next) => {
    // Ensure authentication has been performed
    if (!req.user) {
      return res.status(401).json({ message: "User not authenticated" });
    }

    // Ensure the role exists on the user object
    if (!req.user.role) {
      return res.status(403).json({ message: "User role not found" });
    }

    // Check if user's role is allowed
    if (!roles.includes(req.user.role)) {
      return res.status(403).json({ message: "Access denied: insufficient permissions" });
    }

    next();
  };
};
