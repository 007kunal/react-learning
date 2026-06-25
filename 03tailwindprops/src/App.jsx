import { useState } from "react";
import "./App.css";

function App() {
  const [count, setCount] = useState(0);

  return (
    <>
      <h1 className="bg-green-500 text-white  rounded-xl ">Tailwind Working?</h1>
    </>
  );
}

export default App;
