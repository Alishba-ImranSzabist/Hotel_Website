export default function AboutUs() {
  return (
    <div
      style={{
        backgroundColor: "#f7f0e6",
        minHeight: "100vh",
        padding: "40px",
        display: "flex",
        flexDirection: "column",
        alignItems: "center", // centers everything horizontally
        textAlign: "center", // makes text balanced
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
        About Us
      </h2>
      <p
        style={{
          color: "#444",
          fontSize: "18px",
          lineHeight: "1.6",
          maxWidth: "800px",
          marginBottom: "30px",
        }}
      >
        Grand Horizon Hotel is a premium hospitality destination that offers
        world-class rooms, fine dining, and exceptional guest services. Our
        mission is to provide comfort, elegance, and memorable experiences to
        travelers from all over the world.
      </p>
      <div style={{ width: "100%", display: "flex", justifyContent: "center" }}>
        <img
          src="https://tse4.mm.bing.net/th/id/OIP.aLFzniUVswHIeEYH1RB-jwHaC9?pid=Api&P=0&h=220"
          alt="Hotel Lobby"
          style={{
            width: "60%",
            borderRadius: "12px",
            boxShadow: "0px 4px 12px rgba(0,0,0,0.2)",
          }}
        />
      </div>
    </div>
  );
}
