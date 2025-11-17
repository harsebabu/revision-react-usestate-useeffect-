

import React, { useState } from "react";

function App() {
  const [color, setColor] = useState("red");
  const [dark, setDark] = useState(false);
  const [favorites, setFavorites] = useState([]);

  // Change color
  function changeColor(newColor) {
    setColor(newColor);
  }

  // Random color generator
  function randomColor() {
    const hex = "#" + Math.floor(Math.random() * 16777215).toString(16);
    setColor(hex);
  }

  // Add to favorites
  function addFavorite() {
    if (!favorites.includes(color)) {
      setFavorites([...favorites, color]);
    }
  }

  // Reset color
  function resetColor() {
    setColor("white");
  }

  return (
    <div
      style={{
        background: dark ? "#111" : "#f2f2f2",
        minHeight: "100vh",
        padding: "20px",
        transition: "0.4s",
      }}
    >
      <h1 style={{ textAlign: "center", color: dark ? "white" : "black" }}>
        Advanced Color Changer 🎨
      </h1>

      {/* Main Color Box */}
      <div
        style={{
          background: color,
          height: "400px",
          borderRadius: "20px",
          boxShadow: "0 0 20px rgba(0,0,0,0.3)",
          transition: "0.3s ease-in-out",
        }}
      />

      <p style={{ textAlign: "center", marginTop: "10px", color: dark ? "white" : "black" }}>
        Current Color: <b>{color}</b>
      </p>

      {/* Buttons */}
      <div style={{ display: "flex", gap: "20px", justifyContent: "center", marginTop: "20px" }}>
        <button onClick={() => changeColor("red")}>Red</button>
        <button onClick={() => changeColor("yellow")}>Yellow</button>
        <button onClick={() => changeColor("green")}>Green</button>
        <button onClick={randomColor}>Random ✨</button>
        <button onClick={resetColor}>Reset</button>
        <button onClick={addFavorite}>Add to Favorites ❤️</button>
        <button onClick={() => setDark(!dark)}>
          {dark ? "Light Mode" : "Dark Mode"}
        </button>
      </div>

      {/* Favorite Colors Display */}
      <h2 style={{ color: dark ? "white" : "black", marginTop: "30px" }}>Favorite Colors:</h2>

      <div style={{ display: "flex", gap: "15px", flexWrap: "wrap" }}>
        {favorites.map((fav, index) => (
          <div
            key={index}
            onClick={() => setColor(fav)}
            style={{
              background: fav,
              width: "60px",
              height: "60px",
              borderRadius: "10px",
              cursor: "pointer",
              border: "2px solid #000",
              transition: "0.2s",
            }}
          />
        ))}
      </div>
    </div>
  );
}

export default App;
