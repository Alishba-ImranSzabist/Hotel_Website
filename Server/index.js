const express = require("express");
const userRoutes = require("./routes/userRoutes");
const roomRoutes = require("./routes/Roomroutes");
const BookingRoutes = require("./routes/Bookingroutes");
const ConnectDb = require("./config/db");
const cors = require("cors");
const multer = require("multer");
const app = express();
const path = require("path");

ConnectDb();
app.use(express.json());
app.use(cors());
app.use("/uploads", express.static(path.join(__dirname, "uploads")));
app.use("/api/user", userRoutes);
app.use("/api/rooms", roomRoutes);
app.use("/api/booking", BookingRoutes);

const port = 3000;

app.listen(port, () => {
  console.log(`server is running on port ${port}`);
});
