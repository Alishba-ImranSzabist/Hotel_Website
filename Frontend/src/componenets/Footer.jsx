export default function Footer() {
  return (
    <footer
      style={{
        backgroundColor: "#4a2e1f", // dark brown
        color: "#f7f0e6", // beige text
        padding: "40px 20px",
        // marginTop: "40px",
      }}
    >
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "1fr 1fr 1fr",
          gap: "20px",
          maxWidth: "1100px",
          margin: "0 auto",
        }}
      >
        {/* Hotel Intro */}
        <div>
          <h3
            style={{ color: "#ecc500", fontSize: "25px", marginBottom: "12px",fontWeight:'bold' }}
          >
            Grand Horizon Hotel
          </h3>
          <p style={{ color: "#ecc500", fontSize: "14px", lineHeight: "1.6" }}>
            A place where luxury meets comfort. Perfect for your stay in the
            heart of [Karachi].
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h3
            style={{
              color: "#ecc500",
              fontSize: "20px",
              marginBottom: "12px",
            }}
          >
            Quick Links
          </h3>
          <ul
            style={{
              color: "#ecc500",
              listStyle: "none",
              padding: 0,
              fontSize: "14px",
            }}
          >
            <li>
              <a
                href="/rooms"
                style={{ color: "#ecc500", textDecoration: "none" }}
              >
                Rooms & Suites
              </a>
            </li>
            <li>
              <a
                href="/dining"
                style={{ color: "#ecc500", textDecoration: "none" }}
              >
                Dining
              </a>
            </li>
            <li>
              <a
                href="/offers"
                style={{ color: "#ecc500", textDecoration: "none" }}
              >
                Special Offers
              </a>
            </li>
            <li>
              <a
                href="/events"
                style={{ color: "#ecc500", textDecoration: "none" }}
              >
                Events & Weddings
              </a>
            </li>
          </ul>
        </div>

        {/* Contact / Social */}
        <div>
          <h3
            style={{ color: "#ecc500", fontSize: "20px", marginBottom: "12px" }}
          >
            Stay Connected
          </h3>
          <p style={{ color: "#ecc500", fontSize: "14px", lineHeight: "1.6" }}>
            123 Main Street, [City], [Country] <br />
            +123 456 7890 <br />
            info@hotelname.com
          </p>
          <div
            style={{ color: "#ecc500", marginTop: "10px", fontSize: "18px" }}
          >
            <a
              href="https://facebook.com"
              style={{
                marginRight: "10px",
                color: "#ecc500",
                textDecoration: "none",
              }}
            >
              Facebook
            </a>
            <a
              href="https://instagram.com"
              style={{
                marginRight: "10px",
                color: "#ecc500",
                textDecoration: "none",
              }}
            >
              Instagram
            </a>
          </div>
        </div>
      </div>

      {/* Bottom Line */}
      <div
        style={{
          color: "#ecc500",
          textAlign: "center",
          borderTop: "1px solid #f7f0e6",
          marginTop: "30px",
          paddingTop: "15px",
          fontSize: "13px",
        }}
      >
        © {new Date().getFullYear()} [Hotel Name]. All Rights Reserved.
      </div>
    </footer>
  );
}
