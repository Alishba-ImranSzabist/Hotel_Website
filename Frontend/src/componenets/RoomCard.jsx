import axios from "axios";
import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

export default function RoomCard() {
  const navigate = useNavigate();
  const [rooms, setRooms] = useState([]);

  useEffect(() => {
    const fetchRooms = async () => {
      try {
        const res = await axios.get("http://localhost:3000/api/rooms/roomlist"); // <-- your actual API route
        console.log("Rooms fetched:", res.data);
        if (res.data.status) {
          setRooms(res.data.rooms);
        } else {
          console.error("Failed to load rooms");
        }
      } catch (err) {
        console.error("Error fetching rooms:", err);
      }
    };

    fetchRooms();
  }, []);

  const cardStyle = {
    margin: "20px",
    

    backgroundColor: "#E6D1B3",
    borderRadius: "12px",
    boxShadow: "0 4px 12px rgba(0, 0, 0, 0.1)",
    overflow: "hidden",
    maxWidth: "320px",
    width: "25%",
    color: "#5C4033",
    fontFamily: "Arial, sans-serif",
  };

  const imageStyle = {
    width: "100%",
    height: "200px",
    objectFit: "cover",
  };

  const contentStyle = {
    padding: "20px",
  };

  const buttonStyle = {
    width: "100%",
    padding: "10px",
    backgroundColor: "#5C4033",
    color: "#FDF3DC",
    border: "none",
    borderRadius: "6px",
    fontSize: "16px",
    cursor: "pointer",
  };

  return (
    <div className="heading">
      <h1
        style={{
          textAlign: "center",
          fontSize: "30px",
          margin: "30px",
          color: "#4a2e1f",
          fontWeight: "bold",
        }}
      >
        RoomsList
      </h1>
      <div
        style={{
          display: "flex",
          gap: "20px",
          flexWrap: "wrap",
          justifyContent: "center",
        }}
      >
        {rooms.map((room) => {
          console.log(`http://localhost:3000${room.photoURl}`);
          return (
            <div key={room._id} style={cardStyle}>
              <img
                src={`http://localhost:3000${room.photoURl}`}
                alt={room?.roomname}
                style={imageStyle}
              />
              <div style={contentStyle}>
                <h3 style={{ fontSize: "20px", marginBottom: "10px" }}>
                  {room?.roomType}
                </h3>

                <p style={{ fontWeight: "bold", marginBottom: "16px" }}>
                  ₹{room?.pricePerNight} / night
                </p>
                <p style={{ fontWeight: "bold", marginBottom: "16px" }}>
                  {room?.description}
                </p>
                <button
                  onClick={() =>
                    navigate(`/roombooking/${room._id}`, { state: room })
                  }
                  style={buttonStyle}
                >
                  Book Now
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
