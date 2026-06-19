import { useState, useEffect } from "react";
import "./App.css";

function App() {
  const [mood, setMood] = useState("");
  const [note, setNote] = useState("");
  const [history, setHistory] = useState([]);

  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem("moods")) || [];
    setHistory(saved);
  }, []);

  const saveMood = () => {
    if (!mood || !note) return;

    const data = {
      mood,
      note,
      date: new Date().toLocaleDateString(),
    };

    const updated = [...history, data];
    setHistory(updated);
    localStorage.setItem("moods", JSON.stringify(updated));

    setMood("");
    setNote("");
  };

  const deleteMood = (index) => {
    const updated = history.filter((_, i) => i !== index);
    setHistory(updated);
    localStorage.setItem("moods", JSON.stringify(updated));
  };

  return (
    <div className="container">
      <h1>😊 Daily Mood Tracker</h1>

      <select value={mood} onChange={(e) => setMood(e.target.value)}>
        <option value="">Choose Mood</option>
        <option>😊 Happy</option>
        <option>😢 Sad</option>
        <option>😎 Relaxed</option>
        <option>🤩 Excited</option>
        <option>😡 Angry</option>
      </select>

      <textarea
        placeholder="Write your thoughts..."
        value={note}
        onChange={(e) => setNote(e.target.value)}
      />

      <button onClick={saveMood}>Save Mood</button>

      <h2>Mood History</h2>

      {history.map((item, index) => (
        <div className="card" key={index}>
          <h3>{item.mood}</h3>
          <p>{item.note}</p>
          <small>{item.date}</small>
          <br />
          <button onClick={() => deleteMood(index)}>Delete</button>
        </div>
      ))}
    </div>
  );
}

export default App;