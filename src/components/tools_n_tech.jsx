import React from "react";
import techStack from "../assets/techStack";
function Tools_n_tech() {
  return (
    <>
      <div className="container m-0 p-0">
        <div className="bg-transparent w-full max-h-full overflow-hidden">
          <div className="items-center text-center text-4xl  text-white font-bold mb-3 mt-10">
            Tools & Technologies
          </div>
          <div className="grid grid-cols-2 md:grid-cols-5 lg:grid-cols-7 gap-4 p-10">
            {techStack.map((tech) => (
              <div
                key={tech.name}
                className="h-xl bg-white rounded-2xl flex flex-col items-center justify-center p-4 shadow-sm hover:shadow-lg transition-all"
              >
                <img
                  src={tech.src}
                  alt={`${tech.name}_icon`}
                  className="w-16 h-16 object-contain mb-3"
                  loading="lazy"
                />
                <h2 className="text-2xl font-bold text-center">{tech.name}</h2>
              </div>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}

export default Tools_n_tech;
