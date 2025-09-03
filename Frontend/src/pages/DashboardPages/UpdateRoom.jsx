// UpdateRoom.jsx
import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";

export default function UpdateRoom() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    roomNumber: "",
    roomType: "Single",
    pricePerNight: "",
    isAvailable: "Yes",
    status: "available",
  });

  useEffect(() => {
    axios.get(`http://localhost:3000/api/rooms/${id}`).then((res) => {
      if (res.data && res.data.room) {
        setFormData(res.data.room);
      }
    });
  }, [id]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.put(
        `http://localhost:3000/api/rooms/updateroom/${id}`,
        formData
      );
      alert(res.data.message);
      navigate("/dashboard/roomlist");
    } catch (error) {
      alert("Error updating room");
      console.error(error);
    }
  };

  return (
    <div style={containerStyle}>
      <form onSubmit={handleSubmit} style={formStyle}>
        <h2 style={headingStyle}>Update Room</h2>
        {Object.entries(formData).map(([key, value]) => (
          <div style={formGroupStyle} key={key}>
            <label htmlFor={key}>
              {key.replace(/([A-Z])/g, " $1").toUpperCase()}
            </label>
            {key === "roomType" || key === "isAvailable" || key === "status" ? (
              <select
                name={key}
                value={value}
                onChange={handleChange}
                style={inputStyle}
              >
                {getOptions(key).map((option) => (
                  <option key={option} value={option}>
                    {option}
                  </option>
                ))}
              </select>
            ) : (
              <input
                type={key === "pricePerNight" ? "number" : "text"}
                name={key}
                value={value}
                onChange={handleChange}
                style={inputStyle}
              />
            )}
          </div>
        ))}
        <button type="submit" style={buttonStyle}>
          Update Room
        </button>
      </form>
    </div>
  );
}

function getOptions(key) {
  switch (key) {
    case "roomType":
      return ["Single", "Double", "Suite", "Deluxe"];
    case "isAvailable":
      return ["Yes", "No"];
    case "status":
      return ["available", "occupied", "cleaning", "maintenance"];
    default:
      return [];
  }
}

const containerStyle = {
  display: "flex",
  justifyContent: "center",
  alignItems: "center",
  minHeight: "100vh",
  fontFamily: "Arial, sans-serif",
  padding: "20px",
  overflowY: "auto", // allow vertical scroll
};


const formStyle = {
  backgroundColor: "#E6D1B3",
  padding: "40px",
  borderRadius: "12px",
  boxShadow: "0 4px 12px rgba(0, 0, 0, 0.1)",
  width: "100%",
  maxWidth: "420px",
  color: "#5C4033",
};

const headingStyle = {
  textAlign: "center",
  marginBottom: "30px",
  fontSize: "28px",
  fontWeight: "bold",
  color: "#5C4033",
};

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

const buttonStyle = {
  width: "100%",
  padding: "12px",
  backgroundColor: "#5C4033",
  color: "#FDF3DC",
  border: "none",
  borderRadius: "6px",
  fontSize: "16px",
  cursor: "pointer",
  marginTop: "10px",
};
