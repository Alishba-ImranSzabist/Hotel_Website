
import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";

export default function DeleteRoom() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [room, setRoom] = useState(null);

  // Fetch room details
  useEffect(() => {
    const fetchRoom = async () => {
      try {
        const res = await axios.get(`http://localhost:3000/api/rooms/${id}`);
        if (res.data && res.data.room) {
          setRoom(res.data.room);
        }
      } catch (err) {
        alert("Failed to fetch room");
        console.error(err);
      }
    };
    fetchRoom();
  }, [id]);

  // Handle Delete
  const handleDelete = async () => {
    try {
      const res = await axios.delete(
        `http://localhost:3000/api/rooms/deleteroom/${id}`
      );
      alert(res.data.message || "Room deleted successfully");
      navigate("/dashboard/roomlist");
    } catch (error) {
      alert("Error deleting room");
      console.log(error);
    }
  };

  if (!room) {
    return (
      <div style={containerStyle}>
        <p style={{ color: "#5C4033" }}>Loading room...</p>
      </div>
    );
  }

  return (
    <div style={containerStyle}>
      <div style={cardStyle}>
        <div style={headerStyle}>Delete Room Confirmation</div>
        <div style={{ padding: "25px" }}>
          <p style={warningTextStyle}>
            Are you sure you want to permanently delete this room?
          </p>

          <div style={infoBoxStyle}>
            <p>
              <strong>Room No:</strong> {room.roomNumber}
            </p>
            <p>
              <strong>Type:</strong> {room.roomType}
            </p>
            <p>
              <strong>Price:</strong> ${room.pricePerNight} / night
            </p>
            <p>
              <strong>Availability:</strong>{" "}
              {room.availability ? "Available " : "Not Available "}
            </p>
          </div>

          <div style={buttonContainerStyle}>
            <button onClick={handleDelete} style={deleteButtonStyle}>
              Yes, Delete
            </button>
            <button
              onClick={() => navigate("/dashboard/roomlist")}
              style={cancelButtonStyle}
            >
              Cancel
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

// ---------------- STYLES ----------------==-------------------------------------------------------------------
const containerStyle = {
  display: "flex",
  justifyContent: "center",
  alignItems: "center",
  minHeight: "100vh",
  background: "linear-gradient(135deg, #fdf3dc, #f5e8dc)",
  fontFamily: "Arial, sans-serif",
};

const cardStyle = {
  backgroundColor: "#fff",
  borderRadius: "16px",
  boxShadow: "0 6px 16px rgba(0,0,0,0.15)",
  maxWidth: "420px",
  width: "100%",
  overflow: "hidden",
};

const headerStyle = {
  background: "linear-gradient(135deg, #b22222, #8b0000)",
  color: "#fff",
  padding: "16px",
  fontSize: "20px",
  fontWeight: "bold",
  textAlign: "center",
};

const warningTextStyle = {
  fontSize: "16px",
  color: "#5C4033",
  marginBottom: "20px",
  textAlign: "center",
};

const infoBoxStyle = {
  backgroundColor: "#f9f4ef",
  padding: "12px",
  borderRadius: "8px",
  marginBottom: "20px",
  fontSize: "14px",
  color: "#333",
};

const buttonContainerStyle = {
  display: "flex",
  justifyContent: "space-between",
  gap: "10px",
};

const deleteButtonStyle = {
  flex: 1,
  backgroundColor: "#b22222",
  color: "#fff",
  border: "none",
  padding: "12px",
  borderRadius: "8px",
  cursor: "pointer",
  fontSize: "15px",
  fontWeight: "bold",
  transition: "0.2s",
};

const cancelButtonStyle = {
  flex: 1,
  backgroundColor: "#5C4033",
  color: "#fff",
  border: "none",
  padding: "12px",
  borderRadius: "8px",
  cursor: "pointer",
  fontSize: "15px",
  fontWeight: "bold",
  transition: "0.2s",
};
