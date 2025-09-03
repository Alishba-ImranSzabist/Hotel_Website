export default function Contact() {
  return (
    <div
      style={{
        backgroundColor: "#f7f0e6",
        minHeight: "100vh",
        paddingLeft: "250px",
        paddingTop:"40px"
      }}
    >
      <h2
        style={{
          fontSize: "32px",
          fontWeight: "bold",
          color: "#4a2e1f",
          marginBottom: "20px",
        }}
      >
        Contact Us
      </h2>

      <h3
        style={{
          color: "#444",
          fontSize: "18px",
          lineHeight: "1.6",
          maxWidth: "800px",
          marginBottom: "30px",
        }}
      >
        At TravelPriceDrops.com we aim to find the best prices for flights,
        hotels and car rentals. We work with the top travel websites in the
        world and have access to a huge range of inventory and prices. We help
        users to compare prices on multiple travel sites and direct your search
        to the ones we have located the cheapest price. Note, that we are not a
        travel agency and do not book any tickets ourselves. So if you have a
        specific travel query please contact a dedicated online travel agency.
        We would love to hear from you on any other matter:
      </h3>
      <form
        style={{
          background: "white",
          padding: "30px",
          borderRadius: "12px",
          maxWidth: "500px",
          boxShadow: "0px 4px 12px rgba(0,0,0,0.1)",
        }}
      >
        <label style={{ display: "block", marginBottom: "15px" }}>
          <span style={{ color: "#4a2e1f", fontWeight: "600" }}>Name</span>
          <input
            type="text"
            style={{
              width: "100%",
              marginTop: "8px",
              padding: "10px",
              borderRadius: "6px",
              border: "1px solid #ccc",
            }}
          />
        </label>
        <label style={{ display: "block", marginBottom: "15px" }}>
          <span style={{ color: "#4a2e1f", fontWeight: "600" }}>Email</span>
          <input
            type="email"
            style={{
              width: "100%",
              marginTop: "8px",
              padding: "10px",
              borderRadius: "6px",
              border: "1px solid #ccc",
            }}
          />
        </label>
        <label style={{ display: "block", marginBottom: "15px" }}>
          <span style={{ color: "#4a2e1f", fontWeight: "600" }}>Message</span>
          <textarea
            style={{
              width: "100%",
              marginTop: "8px",
              padding: "10px",
              borderRadius: "6px",
              border: "1px solid #ccc",
            }}
          ></textarea>
        </label>
        <button
          style={{
            backgroundColor: "#4a2e1f",
            color: "white",
            padding: "10px 20px",
            borderRadius: "6px",
            border: "none",
            cursor: "pointer",
          }}
        >
          Send
        </button>
      </form>
    </div>
  );
}
