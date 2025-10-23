import React from "react";
import { FaRegFolderOpen } from "react-icons/fa6";
import sliderImg01 from "../assets/images/sliderImg01.webp";
import sliderImg02 from "../assets/images/sliderImg02.webp";
import sliderImg03 from "../assets/images/sliderImg03.webp";
import sliderImg04 from "../assets/images/sliderImg04.webp";
import patnersImg from "../assets/images/patners.webp";
import { FiArrowUpRight } from "react-icons/fi";
import Slider from "react-slick";
import { BsArrowUpLeftCircle, BsArrowUpRightCircle } from "react-icons/bs";

const Portfolio = () => {
  const sliderData = [
    {
      title: "Mobile Apps Developer",
      link: "#",
      sliderImg: sliderImg01,
    },
    {
      title: "Node JS Developer",
      link: "#",
      sliderImg: sliderImg02,
    },
    {
      title: "React Apps Developer",
      link: "#",
      sliderImg: sliderImg03,
    },
    {
      title: "Custom web Applications",
      link: "#",
      sliderImg: sliderImg04,
    },
  ];

  // Slider-Setting
  var settings = {
    dots: true,
    infinite: false,
    speed: 500,
    slidesToShow: 3,
    slidesToScroll: 1,
    initialSlide: 0,
    nextArrow: <BsArrowUpRightCircle />,
    prevArrow: <BsArrowUpLeftCircle />,
    responsive: [
      {
        breakpoint: 1024,
        settings: {
          slidesToShow: 3,
        },
      },
      {
        breakpoint: 600,
        settings: {
          slidesToShow: 2,
        },
      },
      {
        breakpoint: 480,
        settings: {
          slidesToShow: 1,
        },
      },
    ],
  };
  return (
    <>
      <div className="container py-10 font-montserrat">
        <div>
          <div>
            <div className="w-[550px] mx-auto">
              <div className="flex gap-3 items-center justify-center">
                <span className="w-8 h-8 rounded-md border flex items-center justify-center bg-red text-white">
                  <FaRegFolderOpen />
                </span>
                <span className="font-medium tracking-wider">Recent Work</span>
              </div>
              <h2 className="text-4xl font-medium mt-5 pe-10 text-center">
                Let's explore my portfolio! I'm excited to share
              </h2>
            </div>
          </div>
          <div>
            <div className="py-12">
              <div className="slider-container protfolio-slider">
                <Slider {...settings}>
                  {sliderData.map((item, i) => (
                    <>
                      <div
                        key={i}
                        className="bg-old-gray rounded-lg w-[400px] h-[450px] relative">
                        <img
                          className="w-full h-full object-cover"
                          src={item.sliderImg}
                          alt={item.title}
                        />
                        <div className="absolute bottom-10 bg-white left-1/2 -translate-x-1/2 flex justify-between items-center p-5 shadow rounded-lg w-9/12 cursor-pointer">
                          <div>{item.title}</div>
                          <div className="w-8 h-8 rounded-full border flex justify-center items-center">
                            <FiArrowUpRight />
                          </div>
                        </div>
                      </div>
                    </>
                  ))}
                </Slider>
              </div>
            </div>
          </div>
        </div>
        <div>
          <div className="my-5 flex gap-4 ">
            <div className="w-[600px]">
              <h2 className="text-4xl font-medium mt-5 pe-10">
                Trusted Partners Building Success Together
              </h2>
              <p className="text-gray text-lg mt-5">
                Lorem ipsum dolor sit amet consectetur, adipisicing elit. Minima
                aliquid voluptate minus delectus accusantium sunt eum.
              </p>
            </div>
            <div className="grid gap-8 grid-cols-2">
              <div className="flex justify-center flex-col p-3 rounded-md shadow-lg font-montserrat">
                <p className="text-center text-3xl font-semibold">102+</p>
                <p>Satisfied Clients</p>
              </div>
              <div className="flex justify-center flex-col p-3 rounded-md shadow-lg font-montserrat">
                <p className="text-center text-3xl font-semibold">102+</p>
                <p>Satisfied Clients</p>
              </div>
              <div className="flex justify-center flex-col p-3 rounded-md shadow-lg font-montserrat">
                <p className="text-center text-3xl font-semibold">102+</p>
                <p>Satisfied Clients</p>
              </div>
              <div className="flex justify-center flex-col p-3 rounded-md shadow-lg font-montserrat">
                <p className="text-center text-3xl font-semibold">102+</p>
                <p>Satisfied Clients</p>
              </div>
            </div>
          </div>
        </div>
        <div className="w-full">
          <img src={patnersImg} alt="" />
        </div>
      </div>
    </>
  );
};

export default Portfolio;
