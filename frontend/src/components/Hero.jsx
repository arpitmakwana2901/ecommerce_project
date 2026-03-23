import React from "react";
import { useNavigate } from "react-router";
import hero_img from "../assets/images/hero.jpeg";

const Hero = () => {
  const navigate = useNavigate();

  return (
    <section style={styles.section}>
      {/* Background Image */}  
      <img src={hero_img} alt="Hero Background" style={styles.bgImage} />

      {/* Dark Overlay */}
      <div style={styles.overlay}></div>
      {/* Content Container */}
      <div style={styles.container}>
        {/* Left Side - Text Content */}
        <div style={styles.leftContent}>
          <h1 style={styles.heading}>INDIA'S OWN TOYS</h1>
          <p style={styles.subtext}>
            Discover fun and educational toys
            <br />
            with amazing deals for kids of all ages.
          </p>
          <div style={styles.buttonGroup}>
            <button
              style={styles.btnPrimary}
              onClick={() => navigate("/products")}
              onMouseEnter={(e) => {
                e.target.style.background = "rgba(255,255,255,0.95)";
                e.target.style.transform = "translateY(-2px)";
                e.target.style.boxShadow = "0 6px 20px rgba(0,0,0,0.3)";
              }}
              onMouseLeave={(e) => {
                e.target.style.background = "rgba(255,255,255,0.85)";
                e.target.style.transform = "translateY(0)";
                e.target.style.boxShadow = "0 3px 10px rgba(0,0,0,0.2)";
              }}
            >
              Shop Now
            </button>
            <button
              style={styles.btnSecondary}
              onClick={() => navigate("/products")}
              onMouseEnter={(e) => {
                e.target.style.background = "rgba(255,255,255,0.15)";
                e.target.style.transform = "translateY(-2px)";
                e.target.style.boxShadow = "0 6px 20px rgba(0,0,0,0.3)";
              }}
              onMouseLeave={(e) => {
                e.target.style.background = "transparent";
                e.target.style.transform = "translateY(0)";
                e.target.style.boxShadow = "none";
              }}
            >
              View Details
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

const styles = {
  section: {
    position: "relative",
    width: "100%",
    minHeight: "100vh",
    display: "flex",
    alignItems: "center",
    overflow: "hidden",
  },
  bgImage: {
    position: "absolute",
    top: 0,
    left: 0,
    width: "100%",
    height: "100%",
    objectFit: "contain",
    objectPosition: "center",
    zIndex: 0,
  },
  overlay: {
    position: "absolute",
    inset: 0,
    background: "rgba(0,0,0,0.40)",
    zIndex: 1,
    pointerEvents: "none",
    width:"100%"
  },
  container: {
    position: "relative",
    zIndex: 2,
    width: "100%",
    maxWidth: "1300px",
    margin: "0 auto",
    padding: "60px 40px",
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    gap: "40px",
  },
  leftContent: {
    flex: "0 0 42%",
    display: "flex",
    flexDirection: "column",
    gap: "20px",
  },
  heading: {
    fontSize: "clamp(2.2rem, 4.5vw, 3.8rem)",
    fontWeight: "900",
    color: "#ffffff",
    lineHeight: "1.1",
    letterSpacing: "-0.5px",
    textShadow: "2px 4px 12px rgba(0,0,0,0.3)",
    margin: 0,
    whiteSpace: "nowrap",
    fontFamily: "'Arial Black', 'Impact', sans-serif",
  },
  subtext: {
    fontSize: "clamp(1rem, 2vw, 1.2rem)",
    color: "rgba(255,255,255,0.9)",
    lineHeight: "1.6",
    margin: 0,
    fontFamily: "'Segoe UI', Arial, sans-serif",
  },
  buttonGroup: {
    display: "flex",
    gap: "16px",
    marginTop: "10px",
    flexWrap: "wrap",
  },
  btnPrimary: {
    padding: "12px 28px",
    fontSize: "1rem",
    fontWeight: "700",
    color: "#3a3adb",
    background: "rgba(255,255,255,0.85)",
    border: "2px solid rgba(255,255,255,0.9)",
    borderRadius: "8px",
    cursor: "pointer",
    transition: "all 0.25s ease",
    boxShadow: "0 3px 10px rgba(0,0,0,0.2)",
    fontFamily: "'Segoe UI', Arial, sans-serif",
    letterSpacing: "0.3px",
  },
  btnSecondary: {
    padding: "12px 28px",
    fontSize: "1rem",
    fontWeight: "700",
    color: "#ffffff",
    background: "transparent",
    border: "2px solid rgba(255,255,255,0.8)",
    borderRadius: "8px",
    cursor: "pointer",
    transition: "all 0.25s ease",
    fontFamily: "'Segoe UI', Arial, sans-serif",
    letterSpacing: "0.3px",
  },
  rightContent: {
    flex: "0 0 55%",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
  },
  heroImage: {
    width: "100%",
    maxWidth: "700px",
    height: "auto",
    objectFit: "contain",
    maxHeight: "80vh",
    borderRadius: "16px",
    filter: "drop-shadow(0 20px 40px rgba(0,0,0,0.4))",
  },
};

export default Hero;
