import React from "react";
import { FaRegUser } from "react-icons/fa";
import { PiLineVerticalBold } from "react-icons/pi";
import workImage from "../assets/images/work_image.jpg";

const About = () => {
  const skillsData = [
    {
      name: "HTML & CSS",
      skill: "100%",
    },
    {
      name: "React Js",
      skill: "95%",
    },
    {
      name: "Express Js",
      skill: "90%",
    },
    {
      name: "Express Js",
      skill: "85%",
    },
    {
      name: "Node Js",
      skill: "83%",
    },
    {
      name: "MongoDB",
      skill: "80%",
    },
  ];
  return (
    <>
      <div className="bg-gradient-to-r from-[#F1E9E9] via-[#CAF7EF] to-[#FFFFFF] font-montserrat">
        <div className="container py-12 ">
          <div className="grid grid-cols-[1fr,2fr] gap-20">
            <div>
              <div className="flex gap-3 items-center">
                <span className="w-8 h-8 rounded-md border flex items-center justify-center bg-blue text-white">
                  <FaRegUser />
                </span>
                <span className="font-medium tracking-wider">About Me</span>
              </div>
              <h2 className="text-4xl font-medium mt-5">
                Short Summary and Work Experience
              </h2>
              <p className="pt-4">
                Experience web developer with 10 yrs in HTML, React Js, Next Js
                and Node Js.
              </p>
              <div className="my-8">
                <h3 className="text-xl font-semibold">
                  My Professional Skills
                </h3>
                <div className="my-5">
                  {skillsData.map((item) => (
                    <>
                      <div className="flex justify-between mt-4">
                        <p>{item.name}</p>
                        <p>{item.skill}</p>
                      </div>
                      <div class="w-full bg-old-gray rounded-full h-2.5 my-1">
                        <div
                          class="bg-gradient-to-r from-[#6366f1] via-[#a855f7] to-[#ec4899] h-2.5 rounded-full"
                          style={{ width: item.skill }}></div>
                      </div>
                    </>
                  ))}
                </div>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-6">
              <div className="grid grid-flow-row gap-6 mt-10">
                <div className="p-6 shadow-lg bg-white rounded-lg">
                  <h2 className="text-2xl font-semibold">
                    Professional HTML Template Designer
                  </h2>
                  <div className="my-3 flex items-center text-base text-old-gray">
                    <p className="">HTML & CSS</p>
                    <PiLineVerticalBold />
                    <p>March 23 - April 24</p>
                  </div>
                  <p className="">
                    Lorem ipsum dolor, sit amet consectetur adipisicing elit.
                    Quam accusamus excepturi vero mollitia quis repellat.
                    Explicabo beatae voluptatibus reprehenderit quaerat.
                  </p>
                </div>
                <div className="p-6 shadow-lg bg-white rounded-lg">
                  <h2 className="text-2xl font-semibold">React JS Developer</h2>
                  <div className="my-3 flex items-center text-base text-old-gray">
                    <p className="">JavaScript</p>
                    <PiLineVerticalBold />
                    <p>March 23 - April 24</p>
                  </div>
                  <p className="">
                    Lorem ipsum dolor, sit amet consectetur adipisicing elit.
                    Quam accusamus excepturi vero mollitia quis repellat.
                    Explicabo beatae voluptatibus reprehenderit quaerat.
                  </p>
                </div>
              </div>
              <div className="grid grid-flow-row gap-6">
                <div className="p-6 shadow-lg bg-white rounded-lg">
                  <h2 className="text-2xl font-semibold">
                    MERN Stack Developer
                  </h2>
                  <div className="my-3 flex items-center text-base text-old-gray">
                    <p className="">JavaScript</p>
                    <PiLineVerticalBold />
                    <p>March 23 - April 24</p>
                  </div>
                  <p className="">
                    Lorem ipsum dolor, sit amet consectetur adipisicing elit.
                    Quam accusamus excepturi vero mollitia quis repellat.
                    Explicabo beatae voluptatibus reprehenderit quaerat.
                  </p>
                </div>
                <div className="p-6 shadow-lg bg-white rounded-lg">
                  <h2 className="text-2xl font-semibold">
                    Professional Node JS Developer
                  </h2>
                  <div className="my-3 flex items-center text-base text-old-gray">
                    <p className="">NodeJS</p>
                    <PiLineVerticalBold />
                    <p>March 23 - April 24</p>
                  </div>
                  <p className="">
                    Lorem ipsum dolor, sit amet consectetur adipisicing elit.
                    Quam accusamus excepturi vero mollitia quis repellat.
                    Explicabo beatae voluptatibus reprehenderit quaerat.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div>
        <div className="container py-5 font-montserrat">
          <div className="grid grid-cols-[2fr,5fr] mt-5 items-center">
            <div>
              <p
                className="text-6xl uppercase"
                style={{
                  WebkitTextStroke: "1px black",
                  WebkitTextFillColor: "#fff",
                }}>
                Working Process
              </p>
            </div>
            <div className="grid grid-cols-[2fr,1fr] justify-between items-center">
              <div className="pe-48">
                <p className="text-5xl">
                  Discover the key Steps that keep me productive and focus
                </p>
              </div>
              <div>
                <img src={workImage} alt="codeImg" />
              </div>
            </div>
          </div>
          <div className="grid grid-cols-4 gap-4">
            <div className="p-5 rounded-lg shadow-lg z-20">
              <div className="w-10 h-10 bg-blue flex justify-center items-center shadow-md rounded-full text-white font-bold relative after:contents[] after:w-full after:h-full after:absolute after:-right-1 after:top-0.5 after:border-2 after:border-black after:rounded-full after:border-dashed after:-z-10">
                <span>01</span>
              </div>
              <h2 className="py-3 font-semibold">User Research</h2>
              <p className="text-gray">
                Lorem ipsum dolor sit amet consectetur adipisicing elit. Dolore
                dicta iure, voluptate natus tempora similique.
              </p>
            </div>
            <div className="p-5 rounded-lg shadow-lg z-20">
              <div className="w-10 h-10 bg-purple flex justify-center items-center shadow-md rounded-full text-white font-bold relative after:contents[] after:w-full after:h-full after:absolute after:-right-1 after:top-0.5 after:border-2 after:border-black after:rounded-full after:border-dashed after:-z-10">
                <span>02</span>
              </div>
              <h2 className="py-3 font-semibold">UI/UX Analysis</h2>
              <p className="text-gray">
                Lorem ipsum dolor sit amet consectetur adipisicing elit. Dolore
                dicta iure, voluptate natus tempora similique.
              </p>
            </div>
            <div className="p-5 rounded-lg shadow-lg z-20">
              <div className="w-10 h-10 bg-red flex justify-center items-center shadow-md rounded-full text-white font-bold relative after:contents[] after:w-full after:h-full after:absolute after:-right-1 after:top-0.5 after:border-2 after:border-black after:rounded-full after:border-dashed after:-z-10">
                <span>03</span>
              </div>
              <h2 className="py-3 font-semibold">Database Desing</h2>
              <p className="text-gray">
                Lorem ipsum dolor sit amet consectetur adipisicing elit. Dolore
                dicta iure, voluptate natus tempora similique.
              </p>
            </div>
            <div className="p-5 rounded-lg shadow-lg z-20">
              <div className="w-10 h-10 bg-black flex justify-center items-center shadow-md rounded-full text-white font-bold relative after:contents[] after:w-full after:h-full after:absolute after:-right-1 after:top-0.5 after:border-2 after:border-black after:rounded-full after:border-dashed after:-z-10">
                <span>04</span>
              </div>
              <h2 className="py-3 font-semibold">API Intregation</h2>
              <p className="text-gray">
                Lorem ipsum dolor sit amet consectetur adipisicing elit. Dolore
                dicta iure, voluptate natus tempora similique.
              </p>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default About;
