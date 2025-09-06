import { useState, useEffect } from "react";
import "./App.css"; // Import CSS file

export default function WhackAMole() {
  const [moles, setMoles] = useState(Array(9).fill(false));
  const [score, setScore] = useState(0);
  const [timeLeft, setTimeLeft] = useState(30);
  const [isPlaying, setIsPlaying] = useState(false);

  const startGame = () => {
    setScore(0);
    setTimeLeft(30);
    setIsPlaying(true);
  };

  // Timer
  useEffect(() => {
    if (!isPlaying) return;
    if (timeLeft <= 0) {
      setIsPlaying(false);
      return;
    }
    const timer = setInterval(() => setTimeLeft((t) => t - 1), 1000);
    return () => clearInterval(timer);
  }, [timeLeft, isPlaying]);

  // Mole pop-up
  useEffect(() => {
    if (!isPlaying) return;
    const interval = setInterval(() => {
      const index = Math.floor(Math.random() * moles.length);
      setMoles((prev) => prev.map((_, i) => (i === index ? true : false)));
    }, 700);
    return () => clearInterval(interval);
  }, [isPlaying, moles.length]);

  const hitMole = (index) => {
    if (!isPlaying) return;
    if (moles[index]) {
      setScore((s) => s + 1);
      setMoles((prev) => prev.map((_, i) => (i === index ? false : prev[i])));
    }
  };

  return (
    <div className="game-container">
      <h1>🐹 Whack-a-Mole 🪓</h1>
      <div className="stats">
        <p>⏱ Time Left: {timeLeft}s</p>
        <p>⭐ Score: {score}</p>
      </div>

      {!isPlaying ? (
        <button onClick={startGame} className="start-btn">Start Game</button>
      ) : (
        <div className="grid">
          {moles.map((isMole, i) => (
            <button
              key={i}
              onClick={() => hitMole(i)}
              className={`hole ${isMole ? "mole" : ""}`}
            >
              {isMole ? "🐹" : ""}
            </button>
          ))}
        </div>
      )}

      {!isPlaying && timeLeft === 0 && (
        <>
        <p className="game-over">⏰ Game Over! </p>
        <p className="game-over-score">Final Score: {score}</p>
        </>
      )}
    </div>
  );
}
