import React from "react";
import user from '../../assets/user.png';
function Navbar() {
  return (
    <>
      <nav className="bg-gray-800 p-1 w-full h-10 flex ">
        <h1 className=" font-sans text-white text-2xl pl-2 font-bold basis-1/3">Portfolio</h1>
        <ul className="list-none flex  text-xl font-medium justify-center gap-15">
            <li className="text-white ">Home</li>
            <li className="text-white">About</li>
            <li className="text-white">Projects</li>
            <li className="text-white">Contact</li>
        </ul>
        <div className="basis-1/3 flex justify-end">
            <img src={user} alt="User" className="w-8 h-8 rounded-full "/>
        </div>
      </nav>
    </>
  );
}

export default Navbar;
