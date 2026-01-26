

import React from "react";
import HomeImg from "../../assets/homee.png"; // Right side transparent image
// import BackgrdImg from "../../assets/background.jpg"; // Your background image

function Middle() {
  return (
    <section
      style={{
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        padding: "50px 80px",
        flexWrap: "wrap",
        minHeight: "calc(140vh - 50px)", // adjust for header + footer
        backgroundImage: `url(${HomeImg})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
        position: "relative",
        borderRadius: "20px",
        margin: "2px",
        color: "#fff",
      }}
    >
      {/* Overlay for readability */}
      <div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          width: "100%",
          height: "100%",
          backgroundColor: "rgba(0, 0, 0, 0.4)",
          borderRadius: "20px", // dark overlay
          zIndex: 0,
        }}
      ></div>

      {/* Left side text */}
      <div style={{ flex: 1, minWidth: "300px", marginRight: "40px", zIndex: 1 }}>
        <h1 style={{ fontSize: "36px", color: "#fff", marginBottom: "20px" }}>
          Welcome to CalmSpace
        </h1>
        <p style={{ fontSize: "18px", lineHeight: "1.6", color: "#fff" }}>
          CalmSpace is your sanctuary for meditation and mental wellness.  
          Explore guided meditations, mindfulness exercises, and wellness resources to help you 
          relax, focus, and rejuvenate your mind and body.
        </p>
      </div>

      {/* Right side transparent image */}
      <div
        style={{
          flex: 1,
          minWidth: "300px",
          display: "flex",
          justifyContent: "center",
          zIndex: 1,
        }}
      >
        {/* <img
          src={HomeImg}
          alt="Meditation Illustration"
          style={{
            width: "350px",
            maxWidth: "100%",
            height: "auto",
            objectFit: "contain",
            opacity: 0.8,
            borderRadius: "10px",
          }}
        /> */}
      </div>
    </section>
  );
}

export default Middle;
