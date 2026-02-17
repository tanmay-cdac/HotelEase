import express from "express";
import { createPaymentIntent, confirmPayment, getAllPayments, getPaymentById } from "../controllers/paymentController.js";
import { verifyToken, isAdmin } from "../middleware/authMiddleware.js";

const router = express.Router();

router.post("/create", verifyToken, createPaymentIntent);
router.put("/confirm", verifyToken, confirmPayment);
router.get("/", verifyToken, isAdmin, getAllPayments);
router.get("/:id", verifyToken, getPaymentById);

export default router;
