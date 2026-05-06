import React from "react";
import { useState, useEffect } from "react";

function App() {
  const [input, setInput] = useState("");
  const [result, setResult] = useState("");
  const [equalPressed, setEqualPressed] = useState(false);

  const handleClick = (value) => {
    setInput(input + value);
    setEqualPressed(false); // reset when typing
  };

  const handleClear = () => {
    setInput("");
    setResult("");
    setEqualPressed(false);
  };

  const handleEqual = () => {
    setEqualPressed(true); // trigger useEffect
  };

  // ✔ Runs calculation only when "=" is pressed
  useEffect(() => {
    if (equalPressed) {
      try {
        // eslint-disable-next-line no-eval
        const res = eval(input);
        setResult(res);
        setInput(res.toString()); // Show result in input box
      } catch {
        setInput("Error");
      }
    }
  }, [equalPressed]); // 🔥 Runs only when "=" is pressed

  
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <div className="bg-white w-80 p-6 rounded-xl shadow-lg">
        <h1 className="text-center text-xl font-bold mb-4 text-gray-700">
          Calculator
        </h1>

        {/* Display result */}
        <input
          value={input}
          readOnly
          className="w-full p-3 border rounded-md text-right text-lg bg-gray-100 mb-4"
        />

        <div className="grid grid-cols-4 gap-3">
          {[
            "7","8","9","/",
            "4","5","6","*",
            "1","2","3","-",
            "0",".","+",
          ].map((item) => (
            <button
              key={item}
              onClick={() => handleClick(item)}
              className="bg-blue-500 text-white p-3 rounded-lg font-semibold hover:bg-blue-600"
            >
              {item}
            </button>
          ))}

          {/* Equal button */}
          <button
            onClick={handleEqual}
            className="bg-green-500 text-white p-3 rounded-lg font-semibold hover:bg-green-600"
          >
            =
          </button>

          {/* Clear button */}
          <button
            onClick={handleClear}
            className="col-span-3 bg-red-500 text-white p-3 rounded-lg font-semibold hover:bg-red-600"
          >
            Clear
          </button>
        </div>
      </div>
    </div>
  );
}

export default App;
