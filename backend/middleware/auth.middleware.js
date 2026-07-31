import jwt from "jsonwebtoken";
import User from "../models/User.model.js";

export const authMiddleware = async (req, res, next) => {
  const authHeader = req.headers["authorization"];

  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    return res.status(401).json({ message: "No token provided" });
  }

  const token = authHeader.split(" ")[1];

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    const user = await User.findById(decoded.id);

    if (!user) {
      return res.status(401).json({ message: "No user found" });
    }

    req.user = user;
    next();
  } catch (error) {
    res.status(401).json({ message: error.message });
  }
};


export const requireVerifiedDriver = (req,res,next) => {
  const user = req.user;
  const isDriver = user.isVerifiedDriver;
  if(isDriver){
    next();
  } else {
    return res.status(403).json({message: "Only Authorized Drivers can access this"})
  }
}
