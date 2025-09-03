// pages/UserList.jsx
import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

export default function UserList() {
  const [users, setUsers] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchUsers = async () => {
      try {
        const res = await axios.get(
          "http://localhost:3000/api/user/getalluser"
        );
        console.log(res);
        if (res.data.status) {
          setUsers(res.data.users);
        } else {
          console.log("Failed to load users");
        }
      } catch (err) {
        console.error("Error fetching users:", err);
      }
    };

    fetchUsers();
  }, []);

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
        User List
      </h2>
      <table style={tableStyle}>
        <thead>
          <tr style={headerStyle}>
            <th style={cellStyle}>ID</th>
            <th style={cellStyle}>Name</th>
            <th style={cellStyle}>Role</th>
            <th style={cellStyle}>Email</th>
            <th style={cellStyle}>Actions</th>
          </tr>
        </thead>
        <tbody>
          {users.map((user) => (
            <tr key={user._id} style={rowStyle}>
              <td style={cellStyle}>{user._id}</td>
              <td style={cellStyle}>{user.name}</td>
              <td style={cellStyle}>{user.role}</td>
              <td style={cellStyle}>{user.email}</td>

              <td style={cellStyle}>
                <button
                  onClick={() =>
                    navigate(`/dashboard/updateuser/${user._id}`, {
                      state: user,
                    })
                  }
                  style={buttonStyle}
                >
                  Update
                </button>
                <button
                  onClick={() => navigate(`/dashboard/deleteuser/${user._id}`)}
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
