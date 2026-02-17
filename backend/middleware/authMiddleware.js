import jwt from "jsonwebtoken";
import dotenv from "dotenv";
dotenv.config();

export const verifyToken = (request, response, next) => {
  const token = request.headers.authorization?.split(" ")[1];
  if (!token) return response.status(401).json({ message: "Access denied. No token provided." });

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    request.user = decoded;
    next();
  } catch (error) {
    response.status(400).json({ message: "Invalid token" });
  }
};

export const isAdmin = (request, response, next) => {
  if (request.user?.role !== "admin") {
    return response.status(403).json({ message: "Access denied: Admins only" });
  }
  next();
};
