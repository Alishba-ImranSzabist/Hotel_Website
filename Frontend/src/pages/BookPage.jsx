import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";


export default function BookPage() {
  const navigate = useNavigate(); 
  const { id } = useParams();
  const [room, setRoom] = useState(null);
  const [formData, setFormData] = useState({
    customerName: "",
    checkInDate: "",
    checkOutDate: "",
  });
  const [message, setMessage] = useState("");

  useEffect(() => {
    axios.get(`http://localhost:3000/api/rooms/${id}`).then((res) => {
      console.log(res.data);
      if (res.data.status) {
        setRoom(res.data.room);
      }
    });
  }, [id]);

  const handleInputChange = (e) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleBooking = async () => {
    try {
      const response = await axios.post("http://localhost:3000/api/booking", {
        roomId: id,
        ...formData,
      });

      if (response.data.status) {
        navigate("/ConfirmedBooking", {
          state: { room, formData }, // 
        });
      } else {
        setMessage("❌ Booking failed: " + response.data.message);
      }
    } catch (err) {
      setMessage("❌ Booking failed due to error.");
      console.log(err);
    }
  };

  return (
    <div
      style={{
        padding: "40px",
        fontFamily: "Segoe UI, sans-serif",
        maxWidth: "800px",
        margin: "0 auto",
      }}
    >
      {room ? (
        <div style={{ marginBottom: "30px" }}>
          <h1
            style={{ fontSize: "28px", marginBottom: "10px", color: "#5C4033" }}
          >
            Book Room {room.roomNumber}
          </h1>
          <img
            src={`http://localhost:3000${room.photoURl}`}
            alt={room.roomname}
            style={{
              width: "100%",
              maxHeight: "300px",
              objectFit: "cover",
              borderRadius: "10px",
              marginBottom: "15px",
              boxShadow: "0 4px 10px rgba(0,0,0,0.1)",
            }}
          />
          <h2 style={{ fontSize: "22px", marginBottom: "5px" }}>
            {room.roomname}
          </h2>
          <p style={{ margin: "5px 0" }}>
            Type: <b>{room.roomType}</b>
          </p>
          <p style={{ margin: "5px 0", fontSize: "18px" }}>
            ₹{room.pricePerNight} / night
          </p>
          <p style={{ margin: "5px 0" }}>
            <b>Availability:</b>{" "}
            <span style={{ color: room.availability ? "green" : "red" }}>
              {room.availability ? "Available" : "Not Available"}
            </span>
          </p>
          <p style={{ lineHeight: "1.5", marginTop: "10px" }}>
            {room.description}
          </p>
        </div>
      ) : (
        <p>Loading room details...</p>
      )}

      <div style={{ marginTop: "20px" }}>
        <label
          style={{ fontWeight: "bold", display: "block", marginBottom: "5px" }}
        >
          Your Name
        </label>
        <input
          name="customerName"
          placeholder="Enter your name"
          value={formData.customerName}
          onChange={handleInputChange}
          style={{
            padding: "10px",
            width: "100%",
            marginBottom: "15px",
            border: "1px solid #ccc",
            borderRadius: "5px",
          }}
        />

        <label
          style={{ fontWeight: "bold", display: "block", marginBottom: "5px" }}
        >
          Check-In Date
        </label>
        <input
          name="checkInDate"
          type="date"
          value={formData.checkInDate}
          onChange={handleInputChange}
          style={{
            padding: "10px",
            width: "100%",
            marginBottom: "15px",
            border: "1px solid #ccc",
            borderRadius: "5px",
          }}
        />

        <label
          style={{ fontWeight: "bold", display: "block", marginBottom: "5px" }}
        >
          Check-Out Date
        </label>
        <input
          name="checkOutDate"
          type="date"
          value={formData.checkOutDate}
          onChange={handleInputChange}
          style={{
            padding: "10px",
            width: "100%",
            marginBottom: "20px",
            border: "1px solid #ccc",
            borderRadius: "5px",
          }}
        />

        <button
          onClick={handleBooking}
          style={{
            padding: "12px 20px",
            backgroundColor: "#5C4033",
            color: "#fff",
            border: "none",
            borderRadius: "6px",
            fontSize: "16px",
            cursor: "pointer",
            width: "100%",
          }}
        >
          Confirm Booking
        </button>
      </div>

      {message && (
        <p
          style={{
            marginTop: "20px",
            fontWeight: "bold",
            color: message.includes("confirmed") ? "green" : "red",
          }}
        >
          {message}
        </p>
      )}
    </div>
  );
}
