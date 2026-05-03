import React, { useState } from "react";

export default function App() {
  const [mood, setMood] = useState("😊");

  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h1>Mood Tracker</h1>
      <h2>{mood}</h2>

      <button onClick={() => setMood("😊 Happy")}>Happy</button>
      <button onClick={() => setMood("😐 Neutral")}>Neutral</button>
      <button onClick={() => setMood("😢 Sad")}>Sad</button>
      <button onClick={() => setMood("😡 Angry")}>Angry</button>
    </div>
  );
}