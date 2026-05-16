import React, { useState } from "react";

function App() {
  const [numbers, setNumbers] = useState([]);

  const generate = () => {
    let arr = [];
    for (let i = 0; i < 30; i++) {
      arr.push(Math.floor(Math.random() * 100));
    }
    setNumbers(arr);
  };

  return (
    <div style={{ padding: 20 }}>
      <h2>Sequence Generator</h2>

      <button onClick={generate}>Generate</button>

      <pre>
        XX{"\n"}
        {numbers.join("\n")}
      </pre>
    </div>
  );
}

export default App;