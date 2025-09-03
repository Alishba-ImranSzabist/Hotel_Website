import React from "react";
import { useLocation, useNavigate } from "react-router-dom";

export default function ConfirmedBooking() {
  const location = useLocation();
  const navigate = useNavigate();
  const { room, formData } = location.state || {}; // data passed from BookPage

  if (!room || !formData) {
    return <p>No booking data found. Please book again.</p>;
  }

  return (
    <div
      style={{
        minHeight: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        backgroundColor: "#f7f7f7",
        padding: "30px",
      }}
    >
      <div
        style={{
          backgroundColor: "#e6d1b3",
          borderRadius: "18px",
          boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
          padding: "40px",
          maxWidth: "600px",
          width: "100%",
          textAlign: "center",
        }}
      >
        <div
          style={{
            fontSize: "60px",
            color: "green",
            marginBottom: "20px",
            display: "flex",
            justifyContent: "center",
          }}
        >
          <img
            src="https://tse2.mm.bing.net/th/id/OIP.QduDtFae2cBXuMzu2kWZ3gHaHV?pid=Api&P=0&h=220"
            alt=""
          />
        </div>
        <h1
          style={{
            color: "#5C4033",
            marginBottom: "15px",
            fontSize: "22px",
            fontWeight: "bold",
          }}
        >
          Booking Confirmed!
        </h1>
        <p style={{ fontSize: "18px", marginBottom: "10px" }}>
          Thank you <b>{formData.customerName}</b>, your booking is confirmed.
        </p>

        <div style={{ textAlign: "left", marginTop: "20px" }}>
          <p>
            <b>Room:</b> {room.roomname} (#{room.roomNumber})
          </p>
          <p>
            <b>Type:</b> {room.roomType}
          </p>
          <p>
            <b>Price per night:</b> ₹{room.pricePerNight}
          </p>
          <p>
            <b>Check-In:</b> {formData.checkInDate}
          </p>
          <p>
            <b>Check-Out:</b> {formData.checkOutDate}
          </p>
        </div>

        <button
          onClick={() => navigate("/")}
          style={{
            marginTop: "30px",
            padding: "12px 20px",
            backgroundColor: "#5C4033",
            color: "#fff",
            border: "none",
            borderRadius: "6px",
            fontSize: "16px",
            cursor: "pointer",
          }}
        >
          Back to Home
        </button>
      </div>
    </div>
  );
}
