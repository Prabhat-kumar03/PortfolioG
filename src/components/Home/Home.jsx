import React,{useState} from "react";
import Clock from "../tab/Clock";
import Weather from "../tab/Weather";
import Calculator from "../tab/Calculator";
import Profession from '../profession'
import Resume from "../tab/Resume";
import calculator from "../../assets/calci.jpg"
import resume from "../../assets/resume.png"
import project from "../../assets/project.png" 
import gmail from "../../assets/gmail.png"
function Home() {
  const [show,setShow]=useState(false);
  return (
    <>
      <div className="w-full min-h-screen bg-transparent flex pt-10">
        <div className="basis-2/3 mt-5 w-full min-h-full">
          <h1 className="text-5xl font-bold text-white">
            Hi , I am <br />
            Prabhat Kumar
          </h1>
          <Profession/>
        </div>
        <div className="basis-1/3  mr-10 w-full min-h-full">
          <img src="https://media3.giphy.com/media/v1.Y2lkPTc5MGI3NjExeDA1dDZ0Zmp2NWs0cmlvMXlsbG03cnBiMDBkNmNnYmNqajkzY3h6ZiZlcD12MV9pbnRlcm5hbF9naWZfYnlfaWQmY3Q9Zw/jBOOXxSJfG8kqMxT11/giphy.gif" className="rounded-xl" alt="no_giphy" />
        </div>
      </div>
      <div className="bg-transparent flex">
        <div className="relative basis-2/3 w-full min-h-full">
          <div className="bg-cover bg-[url(./assets/ipad_bg.jpg)] rounded-3xl shadow-xl border-12 border-l-15 border-r-40 ml-15 border-gray-100 w-9/10 grid grid-cols-3 gap-4 overflow-hidden">
            <div className="h-40 w-44 bg-[rgba(229,231,235,0.5)] flex justify-center items-center rounded-3xl shadow-[rgba(0,0,0,0.25)_0px_1px_1px,rgba(0,0,0,0.25)_0px_2px_8px,rgba(255,255,255,0.1)_0px_0px_0px_4px_inset] m-3">
                <Clock/>
            </div>
            <div className="h-40 w-44 bg-[rgba(229,231,235,0.5)] flex justify-center items-center  rounded-3xl shadow-rgba(0,0,0,0.25)_0px_1px_1px,rgba(0,0,0,0.25)_0px_2px_8px,rgba(255,255,255,0.1)_0px_0px_0px_4px_inset m-3">
                <Weather city="Gujrat"/>
            </div>
            <div className="h-40 w-44 bg-[rgba(229,231,235,0.5)] flex justify-center items-center  rounded-3xl shadow-rgba(0,0,0,0.25)_0px_1px_1px,rgba(0,0,0,0.25)_0px_2px_8px,rgba(255,255,255,0.1)_0px_0px_0px_4px_inset m-3">
                <img src={calculator} alt="Calculator" className="h-34 w-38 rounded-3xl cursor-pointer" onClick={()=>setShow(true)}/>
                {show && (
                <div className="absolute inset-0 flex justify-center items-center bg-transparent z-20">
                  <Calculator setShow={setShow} />
                </div>
              )}
            </div>
            <div className="h-40 w-44 bg-[rgba(229,231,235,0.5)] flex justify-center items-center  rounded-3xl shadow-rgba(0,0,0,0.25)_0px_1px_1px,rgba(0,0,0,0.25)_0px_2px_8px,rgba(255,255,255,0.1)_0px_0px_0px_4px_inset m-3 relative">
                <img src={resume} alt="resume" className="h-32 w-36 rounded-3xl cursor-pointer" onClick={()=>setShow(true)}/>
                {/* <div className="">
                  {show && <Resume/>}
                </div> */}
            </div>
            <div className="h-40 w-44 bg-[rgba(229,231,235,0.5)] flex justify-center items-center  rounded-3xl shadow-rgba(0,0,0,0.25)_0px_1px_1px,rgba(0,0,0,0.25)_0px_2px_8px,rgba(255,255,255,0.1)_0px_0px_0px_4px_inset m-3">
                <img src={project} alt="projects" className="h-32 w-36 rounded-3xl cursor-pointer" />
            </div>
            <div className="h-40 w-44 bg-[rgba(229,231,235,0.5)] flex justify-center items-center  rounded-3xl shadow-rgba(0,0,0,0.25)_0px_1px_1px,rgba(0,0,0,0.25)_0px_2px_8px,rgba(255,255,255,0.1)_0px_0px_0px_4px_inset m-3">
                <img src={gmail} alt="contact" className="h-36 w-30 rounded-3xl cursor-pointer" />
            </div>
          </div>
        </div>
        <div className="basis-1/3 w-full min-h-full">
          <p className="text-white mt-5 text-lg pt-3 pr-10">
            This is a sample portfolio in which I have mentioned all my previous work, skills
            and my techstack. Here , in the left , its a tab with few mini projects , you can click on them to enjoy. 
          </p>
        </div>
      </div>
    </>
  );
}

export default Home;
