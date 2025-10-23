import React from "react";
import { FaBloggerB } from "react-icons/fa";
import sliderImg02 from "../assets/images/sliderImg02.webp";
import { FaCircleArrowRight } from "react-icons/fa6";

const Articles = () => {
  return (
    <>
      <div className="container py-10 font-montserrat">
        <div>
          <div className="grid grid-cols-2 gap-5">
            <div>
              <div className="flex gap-3 items-center">
                <span className="w-8 h-8 rounded-md border flex items-center justify-center bg-purple text-white">
                  <FaBloggerB />
                </span>
                <span className="font-medium tracking-wider">
                  Explore Article
                </span>
              </div>
              <h2 className="text-4xl font-medium mt-5 pe-10">
                Stay ahead of the curve! I've compiled the latest updates
              </h2>
            </div>
            <div className="flex gap-10">
              <div className="w-5 h-full  rounded-full  border-purple border">
                <span className="block w-full h-6 rounded-full bg-purple"></span>
              </div>
              <p className="leading-7 text-xl">
                Welcome to my personal blog, where I invite you to delve into a
                world of insights ideas. join me on a journey of self-discovery.
                as share thoughts, experiences, and reflections that shape my
                perspective.
              </p>
            </div>
          </div>
        </div>
        <div>
          <div>
            <div>
              <img src={sliderImg02} alt="Slider imgage" className="object-cover"/>
                      </div>
                      <div>
                          <p className="">Blog Post Title</p>
                      </div>
                      <div>
                          <p>Feb 12, 2024 | UI Design</p>
                          <FaCircleArrowRight />
                      </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Articles;
