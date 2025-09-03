import React, { useState } from "react";
import axios from "axios";
import { useNavigate, useParams } from "react-router-dom";

import { useEffect } from "react";

export default function UpdateUser() {
  const navigate = useNavigate();

   const { id } = useParams(); //  get ID from URL
   const [formData, setFormData] = useState({
     email: "",
     name: "",
     phone: "",
     role: "guest",
     password: "",
   });

   useEffect(() => {
     // fetch user data to pre-fill form
     const fetchUser = async () => {
       try {
         const res = await axios.get(`http://localhost:3000/api/user/${id}`);
         const user = res.data.user;
         setFormData({
           email: user.email || "",
           name: user.name || "",
           phone: user.phone || "",
           role: user.role || "guest",
           password: "",
         });
       } catch (err) {
         alert("Failed to fetch user");
         console.log(err)
       }
     };
     fetchUser();
   }, [id]);

   const handleChange = (e) => {
     const { name, value } = e.target;
     setFormData({ ...formData, [name]: value });
   };

   const handleUpdate = async (e) => {
     e.preventDefault();
     try {
       const res = await axios.put(
         `http://localhost:3000/api/user/update/${id}`,
         formData
       );

      
         alert(res.data.message);
         navigate("/dashboard/userslist");
      
       
     } catch (error) {
       alert( "Error updating user.");
       console.error(error);
     }
   };


  return (
    <div style={containerStyle}>
      <form onSubmit={handleUpdate} style={formStyle}>
        <h2 style={titleStyle}>Update User</h2>

        <div style={formGroupStyle}>
          <label>Email (to identify user)</label>
          <input
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            style={inputStyle}
            required
          />
        </div>

        <div style={formGroupStyle}>
          <label>Full Name</label>
          <input
            type="text"
            name="name"
            value={formData.name}
            onChange={handleChange}
            style={inputStyle}
          />
        </div>

        <div style={formGroupStyle}>
          <label>Phone Number</label>
          <input
            type="tel"
            name="phone"
            value={formData.phone}
            onChange={handleChange}
            style={inputStyle}
          />
        </div>

        <div style={formGroupStyle}>
          <label>Role</label>
          <select
            name="role"
            value={formData.role}
            onChange={handleChange}
            style={inputStyle}
          >
            <option value="guest">Guest</option>
            <option value="admin">Admin</option>
            <option value="receptionist">Receptionist</option>
            <option value="staff">Staff</option>
          </select>
        </div>

        <div style={formGroupStyle}>
          <label>New Password</label>
          <input
            type="password"
            name="password"
            value={formData.password}
            onChange={handleChange}
            style={inputStyle}
          />
        </div>

        <button type="submit" style={buttonStyle}>
          Update User
        </button>
      </form>
    </div>
  );
}

const containerStyle = {
  display: "flex",
  justifyContent: "center",
  alignItems: "center",
  height: "100vh",
  fontFamily: "Arial, sans-serif",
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

const titleStyle = {
  textAlign: "center",
  marginBottom: "30px",
  fontSize: "28px",
  fontWeight: "bold",
};

const formGroupStyle = {
  marginBottom: "18px",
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
