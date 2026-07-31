import express from "express";
import { authMiddleware, requireVerifiedDriver } from "../middleware/auth.middleware.js";
import { createRide, getRideById, getRides } from "../controllers/ride.controller.js";

const router = express.Router();

router.post("/", authMiddleware,requireVerifiedDriver ,createRide);
router.get("/", authMiddleware, getRides);
router.get("/:rideId", authMiddleware, getRideById);

export default router;
