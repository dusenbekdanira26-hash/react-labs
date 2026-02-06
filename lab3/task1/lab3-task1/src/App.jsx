import { useState } from "react";

function App() {
  const [show, setShow] = useState(false);

  return (
    <>
      <button onClick={() => setShow(!show)}>
        Toggle text
      </button>

      {show && <p>Hello from Lab 3 Task 1</p>}
    </>
  );
}

export default App;
