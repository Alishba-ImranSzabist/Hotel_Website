export default function Feedback() {
  return (
    <div
      style={{
        backgroundColor: "#f7f0e6",
        minHeight: "100vh",
     
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        gap: "60px", 
      }}
    >
      {/* Left Side - Feedback Form */}
      <div style={{ flex: 1, maxWidth: "500px" ,height:"600px"}}>
        <h2
          style={{
            fontSize: "32px",
            fontWeight: "bold",
            color: "#4a2e1f",
            marginBottom: "20px",
          }}
        >
          Feedback
        </h2>
        <p style={{ color: "#444", marginBottom: "20px", fontSize: "18px" }}>
          We value your opinion! Please share your feedback about your stay with
          us.
        </p>
        <form
          style={{
            background: "white",
            padding: "30px",
            borderRadius: "12px",
            boxShadow: "0px 4px 12px rgba(0,0,0,0.1)",
          }}
        >
          <label style={{ display: "block", marginBottom: "15px" }}>
            <span style={{ color: "#4a2e1f", fontWeight: "600" }}>
              Your Feedback
            </span>
            <textarea
              style={{
                width: "100%",
                marginTop: "8px",
                padding: "10px",
                borderRadius: "6px",
                border: "1px solid #ccc",
                minHeight: "120px",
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
            Submit
          </button>
        </form>
      </div>

      {/* Right Side - Image */}
      <div style={{ flex: 1, maxWidth: "500px",height:"60vh" }}>
        <img
          src="https://tse3.mm.bing.net/th/id/OIP.I56T0PZIk0Dvn0mHQmPzAQHaE7?pid=Api&h=220&P=0"
          alt="Hotel Feedback"
          style={{
            borderRadius: "12px",
            boxShadow: "0px 4px 12px rgba(0,0,0,0.2)",
            width: "100%",
            objectFit: "cover",
          }}
        />
      </div>
    </div>
  );
}
