const Room = require("../models/RomSchema"); // or use { default: Room } if exported that way

const roomcontroller = {
  createroom: async (req, res) => {
  try {
    const { roomNumber } = req.body;

    const existingroom = await Room.findOne({ roomNumber });
    if (existingroom) {
      return res.json({
        message: "Room already exists with this room number",
        status: false,
      });
    }

    // build room object
    const roomData = {
      ...req.body,
      photoURl: req.file ? `/uploads/${req.file.filename}` : null, // save path
    };

    const room = new Room(roomData);
    await room.save();

    res.json({
      message: "Room Created",
      status: true,
      room,
    });
  } catch (err) {
    console.error(err);
    res.json({
      message: "Failed to create room",
      status: false,
    });
  }
},

  // Update Room
  updateroom: async (req, res) => {
    try {
      const { id } = req.params; // Room ID from URL
      const updatedData = req.body;

      const room = await Room.findByIdAndUpdate(id, updatedData, {
        new: true,
        runValidators: true,
      });

      if (!room) {
        return res.json({
          message: "Room not found",
          status: false,
        });
      }

      res.json({
        message: "Room updated successfully",
        status: true,
        room,
      });
    } catch (err) {
      console.error(err);
      res.json({
        message: "Failed to update room",
        status: false,
      });
    }
  },

  // Delete Room
  deleteroom: async (req, res) => {
    try {
      const { id } = req.params;

      const room = await Room.findByIdAndDelete(id);

      if (!room) {
        return res.json({
          message: "Room not found",
          status: false,
        });
      }

      res.json({
        message: "Room deleted successfully",
        status: true,
      });
    } catch (err) {
      console.error(err);
      res.json({
        message: "Failed to delete room",
        status: false,
      });
    }
  },
  getAllRooms: async (req, res) => {
    try {
      const rooms = await Room.find();
      res.json({
        message: "All rooms fetched successfully",
        status: true,
        rooms,
      });
    } catch (err) {
      console.error(err);
      res.json({
        message: "Failed to fetch rooms",
        status: false,
      });
    }
  },

  getRoomById: async (req, res) => {
    const { id } = req.params;

    try {
      const room = await Room.findById(id);

      if (!room) {
        return res.json({
          message: "Room not found",
          status: false,
        });
      }

      res.json({
        message: "Room fetched successfully",
        status: true,
        room,
      });
    } catch (err) {
      console.error("Error fetching room by ID:", err);
      res.json({
        message: "Failed to fetch room",
        status: false,
      });
    }
  },
};

module.exports = roomcontroller;
