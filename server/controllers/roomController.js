const Room = require("../models/Room");

const addRoom = async (req, res) => {
  try {
    const {
      roomNumber,
      roomType,
      price,
      capacity,
      description,
    } = req.body;

    const roomExists = await Room.findOne({ roomNumber });

    if (roomExists) {
      return res.status(400).json({
        message: "Room already exists",
      });
    }

    const room = await Room.create({
      roomNumber,
      roomType,
      price,
      capacity,
      description,
    });

    res.status(201).json({
      message: "Room Added Successfully",
      room,
    });

  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

const getAllRooms = async (req, res) => {
  try {
    const rooms = await Room.find();

    res.status(200).json({
      message: "Rooms Retrieved Successfully",
      totalRooms: rooms.length,
      rooms,
    });

  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

const getRoomById = async (req, res) => {
  try {
    const room = await Room.findById(req.params.id);

    if (!room) {
      return res.status(404).json({
        message: "Room Not Found",
      });
    }

    res.status(200).json({
      message: "Room Retrieved Successfully",
      room,
    });

  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};
const updateRoom = async (req, res) => {
  try {
    const room = await Room.findByIdAndUpdate(
      req.params.id,
      req.body,
      {
        new: true,
        runValidators: true,
      }
    );

    if (!room) {
      return res.status(404).json({
        message: "Room Not Found",
      });
    }

    res.status(200).json({
      message: "Room Updated Successfully",
      room,
    });

  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};
const deleteRoom = async (req, res) => {
  try {
    const room = await Room.findByIdAndDelete(req.params.id);

    if (!room) {
      return res.status(404).json({
        message: "Room Not Found",
      });
    }

    res.status(200).json({
      message: "Room Deleted Successfully",
      room,
    });

  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

module.exports = {
  addRoom,
  getAllRooms,
  getRoomById,
  updateRoom,
  deleteRoom,
};