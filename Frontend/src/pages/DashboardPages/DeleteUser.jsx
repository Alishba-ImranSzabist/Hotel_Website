import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";

export default function DeleteUser() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [user, setUser] = useState(null);

  // Fetch user details
  useEffect(() => {
    const fetchUser = async () => {
      try {
        const res = await axios.get(`http://localhost:3000/api/user/${id}`);
        if (res.data && res.data.user) {
          setUser(res.data.user);
        }
      } catch (err) {
        alert("Failed to fetch user");
        console.error(err);
      }
    };
    fetchUser();
  }, [id]);

  // Handle Delete
  const handleDelete = async () => {
    try {
      const res = await axios.delete(
        `http://localhost:3000/api/user/delete/${id}`
      );
      alert(res.data.message || "User deleted successfully");
      navigate("/dashboard/userslist");
    } catch (error) {
      alert("Error deleting user");
      console.error(error);
    }
  };

  if (!user) {
    return (
      <div style={containerStyle}>
        <p style={{ color: "#5C4033" }}>Loading user...</p>
      </div>
    );
  }

  return (
    <div style={containerStyle}>
      <div style={cardStyle}>
        <div style={headerStyle}> Delete Confirmation</div>
        <div style={{ padding: "25px" }}>
          <p style={warningTextStyle}>
            Are you sure you want to permanently delete this user?
          </p>

          <div style={userInfoStyle}>
            <p>
              <strong>Name:</strong> {user.name}
            </p>
            <p>
              <strong>Email:</strong> {user.email}
            </p>
          </div>

          <div style={buttonContainerStyle}>
            <button onClick={handleDelete} style={deleteButtonStyle}>
              Yes, Delete
            </button>
            <button
              onClick={() => navigate("/dashboard/userslist")}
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

// ---------------- STYLES --------------------------------------------------------------------------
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
  animation: "fadeIn 0.4s ease",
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

const userInfoStyle = {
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
deleteButtonStyle[":hover"] = { backgroundColor: "#8b0000" };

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
cancelButtonStyle[":hover"] = { backgroundColor: "#3e2c23" };
