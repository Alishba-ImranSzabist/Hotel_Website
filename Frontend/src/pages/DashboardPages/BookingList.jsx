// pages/BookingList.jsx
import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

export default function BookingList() {
  const [bookings, setBookings] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchBookings = async () => {
      try {
        const res = await axios.get(
          "http://localhost:3000/api/booking/allbookings"
        ); // <-- your actual API route
        console.log("Bookings fetched:", res.data.bookings);
        if (res.data.status) {
          setBookings(res.data.bookings);
        } else {
          console.error("Failed to load bookings");
        }
      } catch (err) {
        console.error("Error fetching bookings:", err);
      }
    };

    fetchBookings();
  }, []);

  // 🎨 Styles
  const containerStyle = {
    backgroundColor: "#F5E8DC", // light mint green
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
    backgroundColor: "#8B735B", // steel blue (Update)
    color: "#fff",
    border: "none",
    padding: "6px 12px",
    borderRadius: "4px",
    marginRight: "6px",
    cursor: "pointer",
  };

  const deleteButtonStyle = {
    ...buttonStyle,
    backgroundColor: "#B22222", // red (Delete)
  };

  return (
    <div style={containerStyle}>
      <h2 style={{ fontSize: "30px", color: "#2F4F4F", fontWeight: "bold" }}>
        Booking List
      </h2>
      <table style={tableStyle}>
        <thead>
          <tr style={headerStyle}>
            <th style={cellStyle}>Customer Name</th>
            <th style={cellStyle}>Room ID</th>
            <th style={cellStyle}>Check-in Date</th>
            <th style={cellStyle}>Check-out Date</th>
            <th style={cellStyle}>Actions</th>
          </tr>
        </thead>
        <tbody>
          {bookings?.map((booking) => (
            <tr key={booking?._id} style={rowStyle}>
              <td style={cellStyle}>{booking?.customerName}</td>
              <td style={cellStyle}>{booking?.roomId._id}</td>
              <td style={cellStyle}>
                {new Date(booking?.checkInDate).toLocaleDateString()}
              </td>
              <td style={cellStyle}>
                {new Date(booking?.checkOutDate).toLocaleDateString()}
              </td>
              <td style={cellStyle}>
                <button
                  onClick={() =>
                    navigate(`/dashboard/updatebooking/${booking?._id}`, {
                      state: booking,
                    })
                  }
                  style={buttonStyle}
                >
                  Update
                </button>
                <button style={deleteButtonStyle}>Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
