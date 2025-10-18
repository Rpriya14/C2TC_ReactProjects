import React from "react";
import "./App.css";
import styles from "./ModuleStyle.module.css"; // Importing CSS module

function App() {
  // Inline CSS
  const inlineStyle = {
    backgroundColor: "lightblue",
    color: "black",
    fontWeight: "bold",
    textDecoration: "underline solid black",
    width: "100%",
    padding: "10px",
    textAlign: "center",
  };

  return (
    <div>
      <h1>React Styling Examples </h1>

      {/* 1️⃣ Inline CSS Style */}
      <p style={inlineStyle}>
        This is styled using Inline CSS 🟢
      </p>

      {/* 2️⃣ External CSS Style */}
      <p className="externalText">
        This is styled using External CSS 🔵
      </p>

      {/* 3️⃣ CSS Module Style */}
      <p className={styles.moduleText}>
        This is styled using CSS Module 🟣
      </p>
    </div>
  );
}

export default App;
