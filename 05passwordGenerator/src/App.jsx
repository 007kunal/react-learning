import { useState, useCallback, useEffect,useRef  } from "react";

function App() {
   // State represents data that can change over time.
  // Whenever any state changes, React re-renders the component.
  const [length, setLength] = useState(8);
  // Determines whether numbers should be included.
  const [numberAllowed, setnumberAllowed] = useState(false);
  // Determines whether special characters should be included.
  const [charAllowed, setCharAllowed] = useState(true);
   // Stores the generated password.
  const [password, setPassword] = useState("");
 // useCallback memorizes a function.
  // React returns the same function instance until one of the
  // dependencies changes, avoiding unnecessary function recreation.

  //useRef hook
const passwordRef=useRef(null)
  const passwordGenerator = useCallback(() => {
     // Temporary local variable.
    // Since it isn't state, changing it does NOT re-render React.
    let pass = "";
    // Base character set used for password generation.
    let str = " ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrtsuvwxyz";
 // Build the available character pool depending on user choices.
    if (numberAllowed) str += "0123456789";
    if (charAllowed) str += "!@#$%^&*()";
    // Randomly pick 'length' characters.
    for (let i = 0; i < length; i++) {
      let char = Math.floor(Math.random() * str.length);
      pass += str.charAt(char);
    }
    // Updating state tells React to re-render the UI.
    setPassword(pass);//cache me rakhne k lie likha h for optimization 
  }, [length, numberAllowed, charAllowed, setPassword]);
   // useEffect is used for side effects.
  // Here the side effect is generating a new password whenever
  // one of the dependencies changes.
  const copyPasswordToClip=useCallback(()=>{
    passwordRef.current?.select();
    passwordRef.current?.setSelectionRange(0,max)
    window.navigator.clipboard.writeText(password)
  },[password])
  useEffect(() => {
    passwordGenerator();
  }, [length, numberAllowed, charAllowed, passwordGenerator]);
  return (
    <div className="w-full h-screen bg-gray-900 flex justify-center items-center">
      <div className="w-full max-w-md mx-4 shadow-lg rounded-xl px-6 py-5 bg-gray-700">
        <h1 className="text-white text-2xl font-bold text-center mb-4">
          Password Generator
        </h1>

        <div className="flex rounded-lg overflow-hidden mb-4">
          <input
            type="text"
            value={password}
            className="w-full px-3 py-2 outline-none text-gray-800 bg-white"
            placeholder="Password"
            readOnly
            ref={passwordRef}
          />
          <button
          onClick={copyPasswordToClip} className="bg-blue-600 hover:bg-blue-700 active:bg-blue-800 text-white px-4 py-2 shrink-0">
            {" "}
            Copy
          </button>
        </div>

        <div className="flex flex-wrap items-center gap-4 text-sm text-orange-400">
          <div className="flex items-center gap-2">
            <input
              type="range"
              min={6}
              max={100}
              value={length}
              className="cursor-pointer"
              onChange={(e) => {
                setLength(Number(e.target.value));
              }}
            />
            <label>Length: {length}</label>
          </div>

          <div className="flex items-center gap-2">
            <input
              type="checkbox"
              defaultChecked={numberAllowed}
              id="numberInput"
              onChange={() => {
                setnumberAllowed((prev) => !prev);
              }}
            />
            <label htmlFor="numberInput">Numbers</label>
          </div>

          <div className="flex items-center gap-2">
            <input
              type="checkbox"
              defaultChecked={charAllowed}
              id="characterInput"
              onChange={() => {
                setCharAllowed((prev) => !prev);
              }}
            />
            <label htmlFor="characterInput">Characters</label>
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;
