import { useState } from "react";

function App() {
  const [active, setActive] = useState(false);

  return (
    <>
      <button onClick={() => setActive(!active)}>
        Toggle
      </button>

      {active && <p>Text is visible</p>}
    </>
  );
}

export default App;

