import React from "react";

export default function ProfilePage() {
  return (
    <div
      style={{
        backgroundColor: "",
        minHeight: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        padding: "2rem",
      }}
    >
      <div
        style={{
          backgroundColor: "#E6D1B3",
          borderRadius: "1rem",
          padding: "2.5rem",
          width: "100%",
          maxWidth: "600px",
          boxShadow: "0 8px 20px rgba(0,0,0,0.15)",
        }}
      >
        <h2
          style={{
            color: "#5C4033",
            textAlign: "center",
            marginBottom: "2rem",
            fontSize: "28px",
            fontWeight: "bold",
           
          }}
        >
          User Profile
        </h2>

        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: "1.5rem",
          }}
        >
          <img
            src="https://via.placeholder.com/140"
            alt="Profile"
            style={{
              width: "140px",
              height: "140px",
              borderRadius: "50%",
              border: "4px solid #D2B48C",
              transition: "transform 0.3s",
            }}
            onMouseOver={(e) =>
              (e.currentTarget.style.transform = "scale(1.05)")
            }
            onMouseOut={(e) => (e.currentTarget.style.transform = "scale(1)")}
          />

          <div style={{ width: "100%" }}>
            <div style={fieldGroupStyle}>
              <label style={labelStyle}>Name</label>
              <input type="text" value="John Doe" readOnly style={inputStyle} />
            </div>
            <div style={fieldGroupStyle}>
              <label style={labelStyle}>Email</label>
              <input
                type="text"
                value="john@example.com"
                readOnly
                style={inputStyle}
              />
            </div>
            <div style={fieldGroupStyle}>
              <label style={labelStyle}>Role</label>
              <input type="text" value="Admin" readOnly style={inputStyle} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

const labelStyle = {
  color: "#2F4F4F",
  fontWeight: "bold",
  marginBottom: "0.3rem",
  display: "block",
};

const fieldGroupStyle = {
  marginBottom: "1.2rem",
};

const inputStyle = {
  width: "100%",
  padding: "12px",
  borderRadius: "10px",
  border: "1px solid #ccc",
  backgroundColor: "#fff",
  fontSize: "16px",
};
