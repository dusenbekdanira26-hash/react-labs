import { useState } from "react";

function App() {
  const [count, setCount] = useState(0);

  return (
    <>
      <h2>Counter</h2>
      <button onClick={() => setCount(count + 1)}>
        +
      </button>
      <span style={{ margin: "0 10px" }}>{count}</span>
      <button onClick={() => setCount(count - 1)}>
        -
      </button>
    </>
  );
}

export default App;
