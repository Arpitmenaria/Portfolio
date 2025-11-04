import React from "react";

function Navbar() {
  return (
    <nav
      style={{
        position: "fixed",
        top: 0,
        width: "100%",
        zIndex: 10,
        background: "rgba(0,0,0,0.8)",
        padding: "10px",
        textAlign: "center",
      }}
    >
      <a href="#hero" style={{ margin: "0 15px", color: "#00ffff" }}>Home</a>
      <a href="#about" style={{ margin: "0 15px", color: "#00ffff" }}>About</a>
      <a href="#projects" style={{ margin: "0 15px", color: "#00ffff" }}>Projects</a>
      <a href="#skills" style={{ margin: "0 15px", color: "#00ffff" }}>Skills</a>
      <a href="#contact" style={{ margin: "0 15px", color: "#00ffff" }}>Contact</a>
    </nav>
  );
}

export default Navbar;
