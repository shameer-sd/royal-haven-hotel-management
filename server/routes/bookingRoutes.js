const express = require("express");

const router = express.Router();

const authMiddleware = require("../middleware/authMiddleware");

const {
    addBooking,
    getBookings,
    updateBooking
} = require("../controllers/bookingController");

router.post("/add", authMiddleware, addBooking);

router.get("/", authMiddleware, getBookings);

router.put("/:id", authMiddleware, updateBooking);

module.exports = router;