module.exports = function roleCheck(roles) {
  return (req, res, next) => {
    // TEMP ROLE (for testing)
    const userRole = req.headers.role || "Admin";

    if (!roles.includes(userRole)) {
      return res.status(403).json({ message: "Access denied" });
    }
    next();
  };
};
