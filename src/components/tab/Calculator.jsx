import React, { useState } from "react";
import { evaluate } from "mathjs";

function Calculator({ setShow }) {
  const [value, setValue] = useState("");

  const handleEvaluate = () => {
    try {
      setValue(evaluate(value).toString());
    } catch {
      setValue("Err");
    }
  };

  return (
    <div className="relative bg-gray-900 text-white rounded-2xl w-[90%] sm:w-[70%] md:w-[50%] lg:w-[40%] xl:w-[35%] max-w-[380px] p-4 shadow-2xl flex flex-col">
      <div className="flex justify-between items-center mb-2">
        <span className="font-semibold text-sm text-gray-300">Calculator</span>
        <button
          onClick={() => setShow(false)}
          className="text-lg bg-gray-700 hover:bg-gray-600 rounded-full w-7 h-7 flex justify-center items-center"
        >
          ✕
        </button>
      </div>

      <input
        type="text"
        value={value}
        readOnly
        className="w-full text-right text-xl font-bold p-2 rounded-lg bg-gray-800 mb-2 border border-gray-700"
      />

      <div className="grid grid-cols-4 gap-2">
        {[
          "AC",
          "DE",
          ".",
          "/",
          "7",
          "8",
          "9",
          "*",
          "4",
          "5",
          "6",
          "-",
          "1",
          "2",
          "3",
          "+",
          "00",
          "0",
          "=",
        ].map((btn) => (
          <button
            key={btn}
            onClick={() => {
              if (btn === "AC") setValue("");
              else if (btn === "DE") setValue((v) => v.slice(0, -1));
              else if (btn === "=") handleEvaluate();
              else setValue((v) => v + btn);
            }}
            className={`rounded-lg p-2 font-bold text-md ${
              btn === "="
                ? "col-span-2 bg-blue-600 hover:bg-blue-500"
                : "bg-gray-700 hover:bg-gray-600"
            }`}
          >
            {btn}
          </button>
        ))}
      </div>
    </div>
  );
}

export default Calculator;
