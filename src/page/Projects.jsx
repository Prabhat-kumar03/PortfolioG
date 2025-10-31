import React from "react";
import Slider from "react-slick";
import { FaGithub,FaExternalLinkAlt } from "react-icons/fa";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import project from "../assets/projects";

function Projects() {
  var settings = {
    dots: true,
    infinite: true,
    speed: 500,
    slidesToShow: 3,
    slidesToScroll: 1,
    initialSlide: 0,
    responsive: [
      {
        breakpoint: 1024,
        settings: {
          slidesToShow: 3,
          slidesToScroll: 1,
          infinite: true,
          dots: true
        }
      },
      {
        breakpoint: 600,
        settings: {
          slidesToShow: 2,
          slidesToScroll: 1,
          initialSlide: 2
        }
      },
      {
        breakpoint: 480,
        settings: {
          slidesToShow: 1,
          slidesToScroll: 1
        }
      }
    ]
  };
  return (
    <>
      <div className="container m-0 p-0">
        <div className="bg-transparent w-full max-h-full overflow-hidden">
          <div className="items-center text-center text-4xl  text-white font-bold my-10">
            Projects
          </div>
          <div className="w-4/5 m-auto">
            <div className="my-10">
                <Slider {...settings}>
                {project.map((repo)=>
                    <div className="bg-white h-[480px] text-black rounded-xl">
                        <div className="h-36 rounded-t-xl bg-indigo-500 flex justify-center items-center">
                            <p className="text-3xl text-center font-bold w-60 text-white">{repo.name}</p>
                        </div>
                        <div className="flex flex-col justify-center items-center gap-4 p-4">
                            <p className="h-60">{repo.description}</p>
                            <button as="a" href={repo.github} className="flex bg-indigo-500 text-white text-lg px-6 py-1 rounded-xl cursor-pointer gap-2" ><FaGithub className="mt-1"/> Github <FaExternalLinkAlt className="mt-1 size-4"/></button>
                        </div>
                    </div>
                )}
                </Slider>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
export default Projects;
