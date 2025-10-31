import React from "react";
import {ReactTyped} from "react-typed";

function profession() {
  return (
    <div className="text-8xl font-bold text-blue-500">
      <h1>
        I am a{" "}
        <ReactTyped
          className="text-purple-800"
          strings={["Developer", "Frontend Engineer", "UI/UX Designer"]}
          typeSpeed={150}
          backSpeed={100}
          loop
        />
      </h1>
    </div>
  );
}

export default profession;
