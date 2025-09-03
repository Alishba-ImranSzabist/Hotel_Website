// pages/RoomList.jsx
import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

export default function RoomList() {
  const [rooms, setRooms] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchRooms = async () => {
      try {
        const res = await axios.get("http://localhost:3000/api/rooms/roomlist");
        console.log(res);
        if (res.data.status) {
          setRooms(res.data.rooms);
        } else {
          console.log("Failed to load rooms");
        }
      } catch (err) {
        console.error("Error fetching rooms:", err);
      }
    };

    fetchRooms();
  }, []);

  // --- Styles (same as UserList.jsx) ---
  const containerStyle = {
    backgroundColor: "#F5E8DC",
    padding: "40px",
    minHeight: "100vh",
    fontFamily: "sans-serif",
  };

  const tableStyle = {
    width: "100%",
    borderCollapse: "collapse",
    marginTop: "20px",
    backgroundColor: "#fff",
  };

  const headerStyle = {
    backgroundColor: "#D2B48C",
    color: "#fff",
    padding: "10px",
  };

  const rowStyle = {
    borderBottom: "1px solid #ccc",
  };

  const cellStyle = {
    padding: "12px",
    textAlign: "left",
  };

  const buttonStyle = {
    backgroundColor: "#8B735B",
    color: "#fff",
    border: "none",
    padding: "6px 12px",
    borderRadius: "4px",
    marginRight: "6px",
    cursor: "pointer",
  };

  return (
    <div style={containerStyle}>
      <h2 style={{ fontSize: "30px", color: "#5C4033", fontWeight: "bold" }}>
        Room List
      </h2>
      <table style={tableStyle}>
        <thead>
          <tr style={headerStyle}>
            <th style={cellStyle}>Room No</th>
            <th style={cellStyle}>Room Picture</th>
            <th style={cellStyle}>Type</th>
            <th style={cellStyle}>Price / Night</th>
            <th style={cellStyle}>Availability</th>
            <th style={cellStyle}>Status</th>
            <th style={cellStyle}>Actions</th>
          </tr>
        </thead>
        <tbody>
          {rooms.map((room) => (
            <tr key={room._id} style={rowStyle}>
              <td style={cellStyle}>{room.roomNumber}</td>
              <td style={cellStyle}>
                {" "}
                {room.photoURl ? (
                  <img
                    src={`http://localhost:3000${room.photoURl}`}
                    alt="Room"
                    style={{
                      width: "80px",
                      height: "60px",
                      objectFit: "cover",
                      borderRadius: "6px",
                    }}
                  />
                ) : (
                  "No Image"
                )}
              </td>
              <td style={cellStyle}>{room.roomType}</td>
              <td style={cellStyle}>${room.pricePerNight}</td>
              <td style={cellStyle}>
                {room.availability ? "Available ✅" : "Not Available ❌"}
              </td>
              <td style={cellStyle}>{room.status}</td>
              <td style={cellStyle}>
                <button
                  onClick={() =>
                    navigate(`/dashboard/updateroom/${room._id}`, {
                      state: room,
                    })
                  }
                  style={buttonStyle}
                >
                  Update
                </button>
                <button
                  onClick={() => navigate(`/dashboard/deleteroom/${room._id}`)}
                  style={{ ...buttonStyle, backgroundColor: "#B22222" }}
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
