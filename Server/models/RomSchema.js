const mongoose = require("mongoose");

const roomSchema = new mongoose.Schema({
  roomNumber: {
    type: String,
    required: true,
    unique: true,
  },
  roomname: {
    type: String,

    unique: true,
  },
  roomType: {
    type: String,
    required: true,
    enum: ["Single", "Double", "Suite", "Deluxe"],
  },
  pricePerNight: {
    type: Number,
    required: true,
  },
  availability: {
    type: Boolean,
    default: true,
  },
  status: {
    type: String,
    required: true,
    enum: ["cleaning", "occupied", "available", "Maintenance"],
  },
  photoURl: {
    type: String,
    default: true,
  },
  description: {
    type: String,
    default: true,
  },
});

const Room = mongoose.model("Room", roomSchema);

module.exports = Room;
