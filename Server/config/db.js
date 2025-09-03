const { default: mongoose } = require("mongoose");

const ConnectDb = async () => {
  await mongoose
    .connect("mongodb://127.0.0.1:27017/HotelManagement")
    .then(() => console.log("Connected!"))
    .catch(() => console.log("Connection Failed!"));
};

module.exports = ConnectDb;
