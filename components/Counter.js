import { useState } from "react";

export default function Counter({ title }) {
    // I use a state to keep current count and update count value
  const [count, setCount] = useState(0);

  return (
    <div style={{ textAlign: "center" }}>
      <h2>{title}</h2>
      <p style={{ fontSize: "24px" }}>{count}</p>
      {/* I set up an increment and decrement button below */}
      <button onClick={() => setCount(count + 1)} style={{ margin: "5px", padding: "5px 10px" }}>+</button>
      <button onClick={() => setCount(count - 1)} style={{ margin: "5px", padding: "5px 10px" }}>-</button>
    </div>
  );
}

