import express from "express";
import { getAllHotels, getHotelById, createHotel, updateHotel, deleteHotel } from "../controllers/hotelController.js";
import { verifyToken, isAdmin } from "../middleware/authMiddleware.js";

const router = express.Router();

router.get("/", getAllHotels);
router.get("/:id", getHotelById);

router.post("/", verifyToken, isAdmin, createHotel);
router.put("/:id", verifyToken, isAdmin, updateHotel);
router.delete("/:id", verifyToken, isAdmin, deleteHotel);

export default router;
