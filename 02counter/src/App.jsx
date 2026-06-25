import { useState } from "react";
// useState is a React Hook.
// It lets React remember values between renders.
import reactLogo from "./assets/react.svg";
import viteLogo from "./assets/vite.svg";
import heroImg from "./assets/hero.png";
import "./App.css";
function App() {
  // useState(15)
  // 15 is the initial value of the state.
  // counter -> current state value
  // setCounter -> function used to update the state
  let [counter, setCounter] = useState(15);
  // This would NOT work correctly in React:
  // let counter = 15;
  // Because React would reset it every render.
  const addValue = () => {
    // Logs current counter value
    console.log("clicked", counter);
    // Calculate new value
    counter = counter + 1;
    // Tell React to update the state
    setCounter(counter);
    // React sees state changed
    // React re-renders the component
    // UI updates automatically
  };
  const removeValue = () => {
    setCounter((prevCounter) => {
      if (prevCounter > 0) {
        return prevCounter - 1;
      }
      return 0;
    });
  };
  return (
    <>
      {/* Display heading */}
      <h1>React</h1>

      {/* Display current counter value */}
      <h2>counter value: {counter}</h2>

      {/* When button is clicked,
          addValue function runs */}
      <button onClick={addValue}>add value</button>

      <br />

      {/* Remove button currently does nothing */}
      <button onClick={removeValue}>remove value</button>
    </>
  );
}

export default App;
