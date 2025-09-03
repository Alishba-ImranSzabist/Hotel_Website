import React from "react";
import { Carousel } from "react-responsive-carousel";
import "react-responsive-carousel/lib/styles/carousel.min.css";
import RoomCard from "../componenets/RoomCard";
import { useNavigate } from "react-router-dom";

export default function Home() {

   const navigate = useNavigate(); 
  const containerStyle = {
    backgroundColor: "#F8F3EC",
    color: "#5C4033",
    minHeight: "100vh",
    fontFamily: "Segoe UI, sans-serif",
    padding: "20px",
  };

  const headingStyle = {
    textAlign: "center",
    fontSize: "36px",
    marginBottom: "30px",
    color: "#4a2e1f",
  fontWeight:"bold"
    
  };

  const carouselContainer = {
    maxWidth: "1000px",
    margin: "0 auto",
    borderRadius: "10px",
    overflow: "hidden",
    boxShadow: "0 4px 12px rgba(0, 0, 0, 0.15)",
  };

  const imageCaption = {
    backgroundColor: "rgba(0, 0, 0, 0.4)",
    color: "#fff",
    fontSize: "20px",
    padding: "10px",
  };

  return (
    <div style={containerStyle}>
      <h1 style={headingStyle}>Welcome to Grand Horizon Hotel</h1>
      <div style={carouselContainer}>
        <Carousel autoPlay infiniteLoop showThumbs={false}>
          <div>
            <img
              src="https://c4.wallpaperflare.com/wallpaper/500/143/632/hotel-wallpaper-preview.jpg"
              alt="Hotel Exterior"
            />
            <p className="legend" style={imageCaption}>
              Our Grand Hotel View
            </p>
          </div>
          <div>
            <img
              src="https://thumbs.dreamstime.com/b/luxury-hotel-lobby-luxury-hotel-lobby-floored-golden-carpet-nicely-deocrated-blue-lit-ceiling-small-tables-facing-124552511.jpg"
              alt="Hotel Exterior"
            />

            <p className="legend" style={imageCaption}>
              Our Grand Hotel View
            </p>
          </div>
          <div>
            <img
              src="https://thumbs.dreamstime.com/b/elegant-lighting-enhances-modern-luxury-hotel-exterior-creating-sophisticated-ambiance-aig-beautifully-captured-dusk-329953416.jpg"
              alt="Hotel Exterior"
            />

            <p className="legend" style={imageCaption}>
              Our Grand Hotel View
            </p>
          </div>
          <div>
            <img
              src="https://thumbs.dreamstime.com/b/mountain-lodge-lobby-spacious-relaxing-interior-fireplace-outdoor-view-resort-advertising-mountain-lodge-lobby-spacious-relaxing-360332483.jpg"
              alt="Hotel Exterior"
            />

            <p className="legend" style={imageCaption}>
              Our Grand Hotel View
            </p>
          </div>
          <div>
            <img
              src="https://images.unsplash.com/photo-1542314831-068cd1dbfeeb"
              alt="Hotel Exterior"
            />
            <p className="legend" style={imageCaption}>
              Our Grand Hotel View
            </p>
          </div>
          <div>
            <img
              src="https://images.unsplash.com/photo-1582719478250-c89cae4dc85b"
              alt="Hotel Rooms"
            />
            <p className="legend" style={imageCaption}>
              Spacious & Luxurious Rooms
            </p>
          </div>
          <div>
            <img
              src="https://www.anglershotelmiami.com/images/1700-960/rpp_kimpton_ang_pool_deck_final-1-2-1bce4bc5.jpg"
              alt="Hotel Lobby"
            />
            <p className="legend" style={imageCaption}>
              Elegant Hotel Lobby
            </p>
          </div>
          {/* Picture 4: Kitchen */}
          <div>
            <img
              src="https://www.fluidra.com/wp-content/uploads/2022/04/iStock-119926339-2.webp"
              alt="Hotel Kitchen"
            />
            <p className="legend" style={imageCaption}>
              Modern Kitchen Area
            </p>
          </div>

          {/* Picture 5: Pool */}
          <div>
            <img
              src="https://images.ctfassets.net/wlzmdirin2hy/n3cZUpcJhW2rIf0pISFf0/cb9cb9f9eb0d5dd121f57d2ad3c92d24/LX_COM20_TheLook_KitchenBath_Alexander-Design-Inspired-by-Greenwich-Hotel.jpg"
              alt="Hotel Pool"
            />
            <p className="legend" style={imageCaption}>
              Relaxing Pool Area
            </p>
          </div>
          <div>
            <img
              src="https://w0.peakpx.com/wallpaper/856/130/HD-wallpaper-modern-pool-architecture-designed-door-texture-shadows-steel-otto-berkeley-handrail-blue-interior-design-luxury-hotel-unique-trees-pool-5400x3604-serene-reflections-branches-tile.jpg"
              alt="Hotel Pool"
            />
            <p className="legend" style={imageCaption}>
              Rest Area
            </p>
          </div>
        </Carousel>
      </div>

      <section className="text-center py-16">
        <h2 className="text-4xl font-bold text-[#4a2e1f] mb-4">
          Your perfect stay begins here
        </h2>
        <p className="text-lg text-gray-700">Luxury & Comfort in Every Stay</p>
        <button
          onClick={() => navigate("/RoomCard")}
          className="mt-6 bg-[#4a2e1f] text-white px-6 py-3 rounded-xl"
        >
          Book Now
        </button>
      </section>
    </div>
  );
}
