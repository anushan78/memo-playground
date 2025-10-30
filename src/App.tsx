import { useState, useCallback } from "react";
import { ExpensiveList } from "./components/ExpensiveList";
import { MemoButton } from "./components/MemoButton";
import { NormalButton } from "./components/NormalButton";

function App() {
  const [count, setCount] = useState(1000);
  const [clicks, setClicks] = useState(0);

  console.log("App rendered");

  // Without useCallback => new function instance on every render
  const handleNormalClick = () => {
    setClicks((c) => c + 1);
  };

  // With useCallback => stable function instance across renders
  const handleMemoClick = useCallback(() => {
    setClicks((c) => c + 1);
  }, []);

  return (
    <div className="p-6 flex flex-col items-center gap-4">
      <h1 className="text-2xl font-bold mb-4">⚛️ React Memo Playground</h1>
      <ExpensiveList count={count} />
      <div className="flex gap-4">
        <NormalButton onClick={handleNormalClick} />
        <MemoButton onclick={handleMemoClick} />
      </div>
      <p className="text-lg mt-4">Button Clicks: {clicks}</p>
      <button
        onClick={() => setCount((count) => count + 1000)}
        className="bg-purple-600 text-white px-4 py-2 rounded mt-3"
      >
        Increase ExpensiveList Count (Current: {count})
      </button>
    </div>
  );
}

export default App;
