import React from "react";

export default function SettingsPage() {
  return (
    <div style={{ height: "100vh", padding: "2rem" }}>
      <div
        style={{
          backgroundColor: "#E6D1B3",
          borderRadius: "1rem",
          padding: "2rem",
          maxWidth: "600px",
          margin: "0 auto",
          boxShadow: "0 0 10px rgba(0,0,0,0.1)",
        }}
      >
        <h2
          style={{
            color: "#5C4033",
            textAlign: "center",
            fontWeight: "bold",
            fontSize: "28px",
          }}
        >
          Settings
        </h2>
        <form
          style={{
            display: "flex",
            flexDirection: "column",
            gap: "1rem",
            marginTop: "1rem",
          }}
        >
          <div>
            <label>Change Password:</label>
            <input
              type="password"
              placeholder="New Password"
              style={inputStyle}
            />
            <input
              type="password"
              placeholder="Confirm Password"
              style={inputStyle}
            />
          </div>
          <div>
            <label>Notification Settings:</label>
            <select style={inputStyle}>
              <option>Email Only</option>
              <option>SMS Only</option>
              <option>Email & SMS</option>
              <option>None</option>
            </select>
          </div>
          <div>
            <label>Theme Preference:</label>
            <select style={inputStyle}>
              <option>Light</option>
              <option>Dark</option>
            </select>
          </div>
          <button
            type="submit"
            style={{
              backgroundColor: "#5C4033",
              color: "white",
              padding: "0.75rem",
              borderRadius: "0.5rem",
              border: "none",
            }}
          >
            Save Settings
          </button>
        </form>
      </div>
    </div>
  );
}

const inputStyle = {
  display: "block",
  width: "100%",
  padding: "10px",
  margin: "10px 0",
  borderRadius: "8px",
  border: "1px solid #ccc",
  backgroundColor: "#fff",
};
