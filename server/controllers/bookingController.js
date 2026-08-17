const Booking = require("../models/Booking");
const Room = require("../models/Room");

const addBooking = async (req, res) => {
    try {
        const {
            customerName,
            email,
            room: roomId,
            checkInDate,
            checkOutDate,
            guests,
            totalPrice,
        } = req.body;

        // Check required fields
        if (
            !customerName ||
            !email ||
            !roomId ||
            !checkInDate ||
            !checkOutDate ||
            !guests ||
            totalPrice === undefined
        ) {
            return res.status(400).json({
                message: "Please fill in all booking details",
            });
        }

        // Convert dates
        const checkIn = new Date(checkInDate);
        const checkOut = new Date(checkOutDate);

        // Validate dates
        if (
            Number.isNaN(checkIn.getTime()) ||
            Number.isNaN(checkOut.getTime())
        ) {
            return res.status(400).json({
                message: "Invalid booking dates",
            });
        }

        if (checkOut <= checkIn) {
            return res.status(400).json({
                message: "Check-out date must be after check-in date",
            });
        }

        // Validate guests
        if (Number(guests) < 1) {
            return res.status(400).json({
                message: "Number of guests must be at least 1",
            });
        }

        // Find room
        const room = await Room.findById(roomId);

        if (!room) {
            return res.status(404).json({
                message: "Room Not Found",
            });
        }

        // Check if room is under maintenance
        if (room.status === "Maintenance") {
            return res.status(400).json({
                message: "This room is currently under maintenance",
            });
        }

        // Check capacity
        if (Number(guests) > room.capacity) {
            return res.status(400).json({
                message: `This room can accommodate only ${room.capacity} guest(s)`,
            });
        }

        // Check for overlapping bookings
        const overlappingBooking = await Booking.findOne({
            room: roomId,
            status: {
                $nin: ["Cancelled", "Checked Out"],
            },
            checkInDate: {
                $lt: checkOut,
            },
            checkOutDate: {
                $gt: checkIn,
            },
        });

        if (overlappingBooking) {
            return res.status(400).json({
                message:
                    "This room is already booked for the selected dates",
            });
        }

        // Create booking
        const booking = await Booking.create({
            customerName,
            email,
            room: roomId,
            checkInDate: checkIn,
            checkOutDate: checkOut,
            guests: Number(guests),
            totalPrice: Number(totalPrice),
        });

        // Mark room as booked
        room.status = "Booked";
        await room.save();

        res.status(201).json({
            message: "Booking Created Successfully",
            booking,
        });
    } catch (error) {
        console.error(error);

        res.status(500).json({
            message: error.message,
        });
    }
};


// Get all bookings
const getBookings = async (req, res) => {
    try {
        const bookings = await Booking.find()
            .populate("room");

        res.status(200).json({
            message: "Bookings Retrieved Successfully",
            totalBookings: bookings.length,
            bookings,
        });
    } catch (error) {
        res.status(500).json({
            message: error.message,
        });
    }
};


// Update booking status
const updateBooking = async (req, res) => {
    try {
        const booking = await Booking.findById(req.params.id);

        if (!booking) {
            return res.status(404).json({
                message: "Booking Not Found",
            });
        }

        booking.status = req.body.status;

        await booking.save();

        // Make room available after checkout or cancellation
        if (
            req.body.status === "Checked Out" ||
            req.body.status === "Cancelled"
        ) {
            await Room.findByIdAndUpdate(booking.room, {
                status: "Available",
            });
        }

        res.status(200).json({
            message: "Booking Updated Successfully",
            booking,
        });
    } catch (error) {
        res.status(500).json({
            message: error.message,
        });
    }
};


// Export controller functions
module.exports = {
    addBooking,
    getBookings,
    updateBooking,
};