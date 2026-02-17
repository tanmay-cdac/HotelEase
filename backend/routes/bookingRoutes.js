import express from "express";
import { createBooking, getUserBookings, getAllBookings, cancelBooking, updateBookingStatus } from "../controllers/bookingController.js";
import { verifyToken, isAdmin } from "../middleware/authMiddleware.js";

const router = express.Router();

router.post("/", verifyToken, createBooking);
router.get("/user/:userId", verifyToken, getUserBookings);
router.put("/cancel/:id", verifyToken, cancelBooking);

router.get("/", verifyToken, isAdmin, getAllBookings);
router.put("/status/:id", verifyToken, isAdmin, updateBookingStatus);

export default router;
