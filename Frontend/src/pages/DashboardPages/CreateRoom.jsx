import React, { useState } from "react";
import axios from "axios";

export default function CreateRoom() {
  const [file, setFile] = useState();
  console.log(file);
  const [formData, setFormData] = useState({
    roomNumber: "",
    roomType: "Single",
    pricePerNight: "2000",
    isAvailable: "Yes",
    status: "available",
    description: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const data = new FormData();
      data.append("roomNumber", formData.roomNumber);
      data.append("roomType", formData.roomType);
      data.append("pricePerNight", formData.pricePerNight);
      data.append("isAvailable", formData.isAvailable);
      data.append("status", formData.status);
      data.append("description", formData.description);

      if (file) {
        data.append("file", file); // fieldname must match multer's "upload.single('photoURl')"
      }
      let res = await axios.post(
        "http://localhost:3000/api/rooms/create",
        data
      );
      alert(res.data.message);
    } catch (error) {
      alert("Error creating room.");
      console.error(error);
    }
  };

  return (
    <div
      style={{
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        height: "100vh",

        fontFamily: "Arial, sans-serif",
      }}
    >
      <form
        onSubmit={handleSubmit}
        style={{
          backgroundColor: "#E6D1B3",
          padding: "40px",
          borderRadius: "12px",
          boxShadow: "0 4px 12px rgba(0, 0, 0, 0.1)",
          width: "100%",
          maxWidth: "420px",
          color: "#5C4033",
        }}
      >
        <h2
          style={{
            textAlign: "center",
            marginBottom: "30px",
            fontSize: "28px",
            fontWeight: "bold",
          }}
        >
          Create Room
        </h2>

        {/* Room Number */}
        <div style={formGroupStyle}>
          <label htmlFor="roomNumber">Room Number</label>
          <input
            type="text"
            name="roomNumber"
            value={formData.roomNumber}
            onChange={handleChange}
            style={inputStyle}
            required
          />
        </div>

        <div style={formGroupStyle}>
          <label htmlFor="roomNumber">photoURl</label>
          <input
            type="file"
            name="photoURl"
            value={formData.photoURl}
            onChange={(e) => setFile(e.target.files[0])}
            style={inputStyle}
            required
          />
        </div>

        {/* Room Type */}
        <div style={formGroupStyle}>
          <label htmlFor="roomType">Room Type</label>
          <select
            name="roomType"
            value={formData.roomType}
            onChange={handleChange}
            style={inputStyle}
          >
            <option value="Single">Single</option>
            <option value="Double">Double</option>
            <option value="Suite">Suite</option>
            <option value="Deluxe">Deluxe</option>
          </select>
        </div>

        {/* Price Per Night */}
        <div style={formGroupStyle}>
          <label htmlFor="pricePerNight">Price per Night</label>
          <input
            type="number"
            name="pricePerNight"
            value={formData.pricePerNight}
            onChange={handleChange}
            style={inputStyle}
            required
          />
        </div>

        {/* Availability */}
        <div style={formGroupStyle}>
          <label htmlFor="isAvailable">Availability</label>
          <select
            name="isAvailable"
            value={formData.isAvailable}
            onChange={handleChange}
            style={inputStyle}
          >
            <option value="Yes">Yes</option>
            <option value="No">No</option>
          </select>
        </div>

        <div style={formGroupStyle}>
          <label htmlFor="description">Description</label>
          <input
            type="text"
            name="description"
            value={formData.description}
            onChange={handleChange}
            style={inputStyle}
            required
          />
        </div>

        {/* Status */}
        <div style={formGroupStyle}>
          <label htmlFor="status">Status</label>
          <select
            name="status"
            value={formData.status}
            onChange={handleChange}
            style={inputStyle}
          >
            <option value="available">Available </option>
            <option value="occupied">Occupied</option>
            <option value="cleaning">Cleaning</option>
            <option value="Maintenance">Maintenance</option>
          </select>
        </div>

        {/* Submit Button */}
        <button
          type="submit"
          style={{
            width: "100%",
            padding: "12px",
            backgroundColor: "#5C4033",
            color: "#FDF3DC",
            border: "none",
            borderRadius: "6px",
            fontSize: "16px",
            cursor: "pointer",
            marginTop: "10px",
          }}
        >
          Create Room
        </button>
      </form>
    </div>
  );
}

const inputStyle = {
  width: "100%",
  padding: "10px",
  borderRadius: "6px",
  border: "1px solid #ccc",
  marginTop: "6px",
  fontSize: "14px",
  backgroundColor: "#fff",
  color: "#5C4033",
};

const formGroupStyle = {
  marginBottom: "18px",
};
