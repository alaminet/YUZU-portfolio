import React from "react";
import { FaLongArrowAltRight, FaPlay } from "react-icons/fa";

const Banner = () => {
  return (
    <>
      <div className="container pt-[240px] pb-[190px] font-montserrat">
        <div className="w-[470px]">
          <p>Hi I'm Al Amin</p>
          <h2 className="text-7xl font-semibold my-4">React App Developer</h2>
          <p className="">
            I am able to design and develop creative React web applications with
            TailwindCSS or Bootstrap or MaterialCSS
          </p>
          <div className="my-4 flex gap-4">
            <div>
              <button className="flex items-center gap-2 px-3 py-2 bg-blue text-white rounded-md font-medium hover:bg-opacity-80">
                Get Started
                <FaLongArrowAltRight />
              </button>
            </div>
            <div>
              <button className="flex items-center gap-2 px-3 py-2  text-black rounded-md font-medium hover:bg-opacity-80 border hover:opacity-80">
                <FaPlay />
                Watch Demo
              </button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Banner;
