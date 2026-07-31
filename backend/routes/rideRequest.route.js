import express from 'express';
import { authMiddleware, requireVerifiedDriver } from "../middleware/auth.middleware.js";
import {confirmRideRequest, createRideRequest} from "../controllers/rideRequest.controller.js"

const router = express.Router();

router.post('/', authMiddleware, createRideRequest);
router.patch('/:requestId', authMiddleware, requireVerifiedDriver, confirmRideRequest);


export default router;