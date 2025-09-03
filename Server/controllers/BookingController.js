const Booking = require("../models/BookingSchema");
const Room = require("../models/RomSchema");

const roomcontroller = {
  // other controller methods...

  createBooking: async (req, res) => {
    try {
      const { roomId, customerName, checkInDate, checkOutDate } = req.body;

      if (!roomId || !customerName || !checkInDate || !checkOutDate) {
        return res.status(400).json({
          status: false,
          message: "All fields required",
        });
      }

      const room = await Room.findById(roomId);
      if (!room) {
        return res
          .status(404)
          .json({ status: false, message: "Room not found" });
      }

      // Check if dates overlap
      const overlappingBooking = await Booking.findOne({
        roomId,
        $or: [
          {
            checkInDate: {
              $lt: new Date(checkOutDate),
              $gte: new Date(checkInDate),
            },
          },
          {
            checkOutDate: {
              $gt: new Date(checkInDate),
              $lte: new Date(checkOutDate),
            },
          },
        ],
      });

      if (overlappingBooking) {
        return res.status(400).json({
          status: false,
          message: "Room already booked for these dates",
        });
      }

      const booking = new Booking({
        roomId,
        customerName,
        checkInDate,
        checkOutDate,
      });

      await booking.save();

      res.status(201).json({
        status: true,
        message: "Booking confirmed",
        booking,
      });
    } catch (err) {
      console.error(err);
      res.status(500).json({
        status: false,
        message: "Booking failed",
      });
    }
  },

  getAllBookings: async (req, res) => {
    try {
      const bookings = await Booking.find()
        .populate("roomId", "roomNumber roomType pricePerNight") // populate room details
        .sort({ createdAt: -1 }); // latest first

      res.status(200).json({
        status: true,
        bookings,
      });
    } catch (err) {
      console.error(err);
      res.status(500).json({
        status: false,
        message: "Failed to fetch bookings",
      });
    }
  },

  // ============================
  // Get Booking By ID
  // ============================
  getBookingById: async (req, res) => {
    try {
      const { id } = req.params;

      const booking = await Booking.findById(id).populate(
        "roomId",
        "roomNumber roomType pricePerNight"
      );

      if (!booking) {
        return res
          .status(404)
          .json({ status: false, message: "Booking not found" });
      }

      res.status(200).json({
        status: true,
        booking,
      });
    } catch (err) {
      console.error(err);
      res.status(500).json({
        status: false,
        message: "Failed to fetch booking",
      });
    }
  },
};

module.exports = roomcontroller;
