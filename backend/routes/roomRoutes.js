import express from "express";
import { getAllRooms, getRoomById, createRoom, updateRoom, deleteRoom } from "../controllers/roomController.js";
import { verifyToken, isAdmin } from "../middleware/authMiddleware.js";

const router = express.Router();

router.get("/", getAllRooms);
router.get("/:id", getRoomById);

router.post("/", verifyToken, isAdmin, createRoom);
router.put("/:id", verifyToken, isAdmin, updateRoom);
router.delete("/:id", verifyToken, isAdmin, deleteRoom);

export default router;
