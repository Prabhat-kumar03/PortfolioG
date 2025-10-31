import React from 'react'
import { FaLinkedin,FaGithub } from "react-icons/fa";
function Footer() {
    return (
        <div className="bg-gray-700/40 w-full mt-5 ">
            <div className="flex justify-center items-center gap-5 p-4">
                <div className="flex flex-col gap-2  text-white text-xl items-center">
                    <FaLinkedin/>
                    <p>Linked IN</p>
                </div>
                <div className="flex flex-col gap-2 text-white text-xl items-center">
                    <FaGithub/>
                    <p>Github</p>
                </div>
            </div>
            <div className="flex justify-center p-3 text-white items-center">
                <p> 🙏Thank You for visiting this page.</p>
            </div>
        </div>
    )
}

export default Footer
