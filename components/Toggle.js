import { useState } from "react";

// Creates a toggle button with 2 props to manage the text to be displayed when depending on whether isOn is true or false (line 12). The props will default to "On" and "Off" is no props are provided when calling the function
export default function Toggle({ onLabel = "ON", offLabel = "OFF" }) {
  const [isOn, setIsOn] = useState(false);

  return (
    <div style={{ textAlign: "center", marginTop: "20px" }}>
      <button onClick={() => setIsOn(!isOn)} style={{ padding: "5px 15px" }}>
        Toggle
      </button>
      <p>{isOn ? onLabel : offLabel}</p>
    </div>
  );
}

