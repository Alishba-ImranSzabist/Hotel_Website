import React from "react";
import { Link } from "react-router-dom";

function NavbarComponent() {
  return (
    <nav
      style={{
        display: "flex",
        backgroundColor: "#492B04",
        color: "#FFD700",
        justifyContent: "space-between",
        alignItems: "center",
        padding: "10px 30px",
      }}
    >
      {/* Logo */}
      <div className="logo">
        <img
          src="data:image/jpeg;base64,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"
          width={"80px"}
          alt=""
        />
      </div>

      {/* Navigation Links */}
      <div className="links" style={{ flex: 1, marginLeft: "40px" }}>
        <ul
          style={{
            display: "flex",
            listStyle: "none",
            justifyContent: "space-evenly",
            padding: 0,
            margin: 0,
            fontSize: "18px",
            color: "#FFD700",
          }}
        >
          <li>
            <Link to="/" style={linkStyle}>
              Home
            </Link>
          </li>

          <li>
            <Link to="/aboutus" style={linkStyle}>
              AboutUs
            </Link>
          </li>
          <li>
            <Link to="/contact" style={linkStyle}>
              Contact
            </Link>
          </li>
          <li>
            <Link to="/feedback" style={linkStyle}>
              Feedback
            </Link>
          </li>
        </ul>
      </div>

      {/* App Download Text */}
      <div className="app" style={{ marginRight: "20px", fontWeight: "bold" }}>
        Get the App
      </div>

      {/* Auth Buttons */}
      <div className="action-btns">
        <Link to="/signin" style={buttonStyle}>
          Signin
        </Link>
        <Link to="/signup" style={{ ...buttonStyle, marginLeft: "10px" }}>
          Signup
        </Link>
      </div>
    </nav>
  );
}

// Reusable styles
const linkStyle = {
  textDecoration: "none",
  color: "[#F0E8D9]",
  padding: "8px 12px",
  fontWeight: "bold",
  transition: "0.3s",
};

const buttonStyle = {
  border: "1px solid white",
  borderRadius: "20px",
  padding: "8px 20px",
  fontSize: "16px",
  textDecoration: "none",
  color: "white",
  backgroundColor: "#6B3F00",
};

export default NavbarComponent;
