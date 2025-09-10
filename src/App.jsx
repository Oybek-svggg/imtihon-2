import React, { useState, useRef } from "react";

export default function App() {
  const GAME_TIME = 15;
  const [pos, setPos] = useState(randomPos());
  const [bg, setBg] = useState(randomBg());
  const [time, setTime] = useState(GAME_TIME);
  const [score, setScore] = useState(0);
  const [running, setRunning] = useState(false);

  const frogTimer = useRef(null);
  const bgTimer = useRef(null);
  const mainTimer = useRef(null);

  function startGame() {
    stopAll();
    setPos(randomPos());
    setBg(randomBg());
    setTime(GAME_TIME);
    setScore(0);
    setRunning(true);

    frogTimer.current = setInterval(() => setPos(randomPos()), 1000);
    bgTimer.current = setInterval(() => setBg(randomBg()), 2000);
    mainTimer.current = setInterval(() => {
      setTime((t) => {
        if (t <= 1) {
          stopAll();
          setRunning(false);
          return 0;
        }
        return t - 1;
      });
    }, 1000);
  }

  function stopAll() {
    clearInterval(frogTimer.current);
    clearInterval(bgTimer.current);
    clearInterval(mainTimer.current);
  }

  function clickFrog() {
    if (running && time > 0) {
      setScore((s) => s + 1);
      setPos(randomPos());
    }
  }

  function randomPos() {
    const left = Math.floor(Math.random() * 80) + 10;
    const top = Math.floor(Math.random() * 80) + 10;
    return { left: left + "%", top: top + "%" };
  }

  function randomBg() {
    const colors = ["#fef3c7", "#d1fae5", "#dbeafe", "#fee2e2", "#f5f3ff"];
    return colors[Math.floor(Math.random() * colors.length)];
  }

  return (
    <div
      style={{
        minHeight: "100vh",
        background: bg,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        fontFamily: "Arial, sans-serif",
        transition: "background 0.5s",
      }}
    >
      <div
        style={{
          position: "relative",
          width: "600px",
          height: "400px",
          background: "white",
          borderRadius: "16px",
          boxShadow: "0 8px 20px rgba(0,0,0,0.2)",
          overflow: "hidden",
        }}
      >
        <div
          style={{
            padding: "12px 20px",
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            borderBottom: "2px solid #eee",
            background: "#f9fafb",
          }}
        >
          <button
            onClick={startGame}
            style={{
              padding: "8px 16px",
              borderRadius: "8px",
              border: "none",
              background: "#3b82f6",
              color: "white",
              fontWeight: "bold",
              cursor: "pointer",
            }}
          >
            {running ? "Restart" : "Start"}
          </button>
          <div style={{ fontWeight: "bold" }}>⏰ Time: {time}</div>
          <div style={{ fontWeight: "bold" }}>⭐ Score: {score}</div>
        </div>


        <div
          style={{
            position: "absolute",
            left: "50%",
            top: "50%",
            transform: "translate(-50%, -50%)",
            fontSize: "60px",
            fontWeight: "bold",
            color: "#374151",
            pointerEvents: "none",
          }}
        >
          {time}
        </div>

 
        {running && time > 0 && (
          <button
            onClick={clickFrog}
            style={{
              position: "absolute",
              left: pos.left,
              top: pos.top,
              transform: "translate(-50%, -50%)",
              fontSize: "50px",
              background: "transparent",
              border: "none",
              cursor: "pointer",
            }}
          >
            🐸
          </button>
        )}


        {time === 0 && (
          <div
            style={{
              position: "absolute",
              inset: 0,
              background: "rgba(0,0,0,0.5)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <div
              style={{
                background: "white",
                padding: "30px",
                borderRadius: "12px",
                textAlign: "center",
                boxShadow: "0 4px 12px rgba(0,0,0,0.3)",
              }}
            >
              <h2 style={{ marginBottom: "10px" }}>🎮 Game Over</h2>
              <p style={{ fontSize: "18px" }}>Your score: <b>{score}</b></p>
              <button
                onClick={startGame}
                style={{
                  marginTop: "15px",
                  padding: "8px 16px",
                  borderRadius: "8px",
                  border: "none",
                  background: "#10b981",
                  color: "white",
                  fontWeight: "bold",
                  cursor: "pointer",
                }}
              >
                🔄 Restart
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
