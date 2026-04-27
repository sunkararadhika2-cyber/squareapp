import { useState } from "react";

function App() {
  const [side, setSide] = useState("");
  const [area, setArea] = useState(null);

  const calculateArea = async () => {
    try {
      const response = await fetch(
        `http://localhost:8080/api/square/area?side=${side}`
      );
      const result = await response.text();
      setArea(result);
    } catch (error) {
      console.error("Error:", error);
    }
  };

  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h2>Square Area Calculator</h2>

      <input
        type="number"
        placeholder="Enter side"
        value={side}
        onChange={(e) => setSide(e.target.value)}
      />

      <br /><br />

      <button onClick={calculateArea}>Calculate</button>

      {area && <h3>Area: {area}</h3>}
    </div>
  );
}

export default App;