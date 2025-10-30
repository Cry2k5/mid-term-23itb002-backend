import jwt from "jsonwebtoken";
import User from "../models/User.js";

export const protectRoute = async (req, res, next) => {
  try {
    let token = null;

    // Lấy token từ header Authorization nếu có
    if (
      req.headers.authorization &&
      req.headers.authorization.startsWith("Bearer")
    ) {
      token = req.headers.authorization.split(" ")[1];
    } else if (req.cookies.jwt) {
      // fallback lấy từ cookie
      token = req.cookies.jwt;
    }

    if (!token) {
      return res.status(401).json({ message: "Khong du token" });
    }

    const decoded = jwt.verify(token, process.env.JWT_SECRET_KEY);
    if (!decoded) {
      return res.status(401).json({ message: "Token khong hop le" });
    }

    const user = await User.findById(decoded.userId).select("-password");
    if (!user) {
      return res.status(401).json({ message: "Khong tim thay nguoi dung" });
    }

    req.user = user;
    next();
  } catch (error) {
    console.log("Loi trong middleware protectRoute", error);
    res.status(500).json({ message: "Loi server" });
  }
};
