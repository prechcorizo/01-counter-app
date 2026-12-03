import { useState } from "react";
function App() {
  const [count, setCount] = useState(0);
  return (
    <div style={{ textAlign: "center", marginTop: 50 }}>
      <h1>{count}</h1>
      <button onClick={() => setCount(count + 1)}> + Add</button>
      <button onClick={() => setCount(count - 1)}> - Minus</button>
    </div>
  );
}
export default App;
