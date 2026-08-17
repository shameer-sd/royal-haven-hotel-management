const express = require("express");

const router = express.Router();

const authMiddleware = require("../middleware/authMiddleware");

const {
    addRoom,
    getAllRooms,
    getRoomById,
    updateRoom,
    deleteRoom,
} = require("../controllers/roomController");

router.post("/add", authMiddleware, addRoom);

router.get("/", getAllRooms);

router.get("/:id", authMiddleware, getRoomById);

router.put("/:id", authMiddleware, updateRoom);

router.delete("/:id", authMiddleware, deleteRoom)

module.exports = router;