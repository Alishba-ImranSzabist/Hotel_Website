const express = require("express");
const Bookingcontroller = require("../controllers/BookingController");
const router = express.Router();

router.post("/", Bookingcontroller.createBooking);
router.get("/allbookings", Bookingcontroller.getAllBookings);
router.get("/:id", Bookingcontroller.getBookingById);
module.exports = router;
