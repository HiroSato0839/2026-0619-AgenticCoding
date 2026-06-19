import React from "react";
import "./App.css";

function App(): React.ReactElement {
  const [count, setCount] = React.useState<number>(0);

  return (
    <div className="card">
      <h1>React 19 + Vite 6 + TypeScript</h1>
      <button type="button" onClick={() => setCount((count) => count + 1)}>
        count is {count}
      </button>
      <p>
        Edit <code>src/App.tsx</code> and save to test HMR
      </p>
    </div>
  );
}

export default App;
