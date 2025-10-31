import React from 'react'

function Schooling() {
    return (
        <>
            <div className="container m-0 p-0">
                <div className="bg-transparent w-full min-h-screen overflow-hidden">
                    <div className=" items-center text-center text-4xl  text-white font-bold mb-10 mt-10">Education</div>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 p-10">
                        <div className="relative bg-white rounded-lg shadow-md p-6 m-4 overflow-hidden cursor-pointer group transition-all duration-500 ease-in-out max-h-[150px] hover:max-h-[300px]">
                            <h2 className="text-2xl font-bold mb-2">Bachelor of Technology in Computer Science</h2>
                            <p className="text-gray-600 mb-1">Rajkiya Engineering College ,Mainpuri</p>
                            <p className="text-gray-600 mb-1">Dr A.P.J Abdul Kalam Technical University (A.K.T.U)</p>
                            <div className="opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                                <p className="text-gray-600 mb-1">2021 - 2025</p>
                                <p className="text-gray-700">Graduated with First Class Honors</p>
                            </div>
                        </div>
                        <div className="relative bg-white rounded-lg shadow-md p-6 m-4 overflow-hidden cursor-pointer group transition-all duration-500 ease-in-out max-h-[150px] hover:max-h-[300px]">
                            <h2 className="text-2xl font-bold mb-2">Senior Secondary Education (SSE)</h2>
                            <p className="text-gray-600 mb-1">Central Public Academy , Gorakhpur</p>
                            <p className="text-gray-600 mb-1">C.B.S.E</p>
                            <div className="opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                                <p className="text-gray-600 mb-1">2018 - 2020</p>
                                <p className="text-gray-700">Passed with 78.6 % marks.</p>
                            </div>
                        </div>
                        <div className="relative bg-white rounded-lg shadow-md p-6 m-4 overflow-hidden cursor-pointer group transition-all duration-500 ease-in-out max-h-[150px] hover:max-h-[300px]">
                            <h2 className="text-2xl font-bold mb-2">Secondary School Certificate (SSC)</h2>
                            <p className="text-gray-600 mb-1">Saraswati Shishu Mandir , Gorakhpur</p>
                            <p className="text-gray-600 mb-1">C.B.S.E</p>
                            <div className="opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                                <p className="text-gray-600 mb-1">2016 - 2018</p>
                                <p className="text-gray-700">Completed middle school with a focus on foundational subjects.</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </>
    )
}

export default Schooling
