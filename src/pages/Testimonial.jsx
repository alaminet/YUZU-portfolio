import React from "react";
import Slider from "react-slick";
import { FaStar } from "react-icons/fa";
import { IoChatbubblesOutline } from "react-icons/io5";
import { RxDividerVertical } from "react-icons/rx";
import profilepic01 from "../assets/images/profile_pic1.jpg";
import profilepic02 from "../assets/images/profile_pic2.jpg";
import profilepic03 from "../assets/images/profile_pic3.jpg";
import profilepic04 from "../assets/images/profile_pic4.jpg";
import { BsArrowUpLeftCircle, BsArrowUpRightCircle } from "react-icons/bs";

const Testimonial = () => {
  const sliderData = [
    {
      title: "Multi Skilled",
      reviewBy: "Johe Doe",
      position: "CEO at Amazon",
      review:
        "Lorem ipsum dolor sit amet consectetur adipisicing elit. Et quasi adipisci cupiditate, consectetur consequuntur, magnam pariatur neque amet, porro voluptate non dolore reprehenderit officia? Provident error modi eos rem illo numquam repellat unde fugiat iusto voluptas accusantium",
      sliderImg: profilepic01,
    },
    {
      title: "Effective Knowledge",
      reviewBy: "Charly Que",
      position: "CEO at CQL",
      review:
        "Lorem ipsum dolor sit amet consectetur adipisicing elit. Et quasi adipisci cupiditate, consectetur consequuntur, magnam pariatur neque amet, porro voluptate non dolore reprehenderit officia? Provident error modi eos rem illo numquam repellat unde fugiat iusto voluptas accusantium",
      sliderImg: profilepic02,
    },
    {
      title: "Client Friendly",
      reviewBy: "Hafsa Yasmin",
      position: "Director at HYSL",
      review:
        "Lorem ipsum dolor sit amet consectetur adipisicing elit. Et quasi adipisci cupiditate, consectetur consequuntur, magnam pariatur neque amet, porro voluptate non dolore reprehenderit officia? Provident error modi eos rem illo numquam repellat unde fugiat iusto voluptas accusantium",
      sliderImg: profilepic03,
    },
    {
      title: "Super Responsive",
      reviewBy: "Abbas Khan",
      position: "CEO at KHAN ACC",
      review:
        "Lorem ipsum dolor sit amet consectetur adipisicing elit. Et quasi adipisci cupiditate, consectetur consequuntur, magnam pariatur neque amet, porro voluptate non dolore reprehenderit officia? Provident error modi eos rem illo numquam repellat unde fugiat iusto voluptas accusantium",
      sliderImg: profilepic04,
    },
  ];

  // Slider-Setting
  var settings = {
    dots: false,
    infinite: false,
    speed: 500,
    slidesToShow: 1,
    slidesToScroll: 1,
    initialSlide: 0,
    nextArrow: <BsArrowUpRightCircle />,
    prevArrow: <BsArrowUpLeftCircle />,
  };
  return (
    <>
      <div className="container py-10 font-montserrat">
        <div>
          <div className="grid grid-cols-2 gap-5">
            <div>
              <div className="flex gap-3 items-center">
                <span className="w-8 h-8 rounded-md border flex items-center justify-center bg-blue text-white">
                  <IoChatbubblesOutline />
                </span>
                <span className="font-medium tracking-wider">Testimonial</span>
              </div>
              <h2 className="text-4xl font-medium mt-5 pe-10">
                Satisfied Client Reviews: How I Impress Them
              </h2>
            </div>
            <div className="flex gap-10">
              <div className="w-5 h-full  rounded-full  border-blue border">
                <span className="block w-full h-6 rounded-full bg-blue"></span>
              </div>
              <p className="leading-7 text-xl">
                Discover firsthand accounts of clients whose lives were
                positively, transformed thorugh our exceptiional services from
                personalization, consultations to tailored solutions, their
                testimonials showcase.
              </p>
            </div>
          </div>
        </div>
        <div>
          <div className="w-2/3 rounded-md shadow-lg mx-auto p-10 mt-5 slider-container review-slider">
            <Slider {...settings}>
              {sliderData.map((item, i) => (
                <>
                  <div key={i} className="flex justify-center items-center">
                    <p className="text-lg font-semibold">{item.title}</p>
                    <RxDividerVertical className="text-lg font-semibold" />
                    <div className="flex">
                      <FaStar className="text-yellow" />
                      <FaStar className="text-yellow" />
                      <FaStar className="text-yellow" />
                      <FaStar className="text-yellow" />
                      <FaStar className="text-yellow" />
                    </div>
                  </div>
                  <div>
                    <p className="text-center py-3">{item.review}</p>
                  </div>
                  <div className="flex gap-3 items-center justify-center">
                    <div className="w-16 h-16 rounded-full border border-blue flex justify-center items-center">
                      <div className="w-14 h-14 rounded-full">
                        <img
                          src={item.sliderImg}
                          alt="profile picture"
                          className="overflow-hidden rounded-full w-full h-full object-cover"
                        />
                      </div>
                    </div>
                    <div>
                      <p className="font-semibold">{item.reviewBy}</p>
                      <p className="text-sm">{item.position}</p>
                    </div>
                  </div>
                </>
              ))}
            </Slider>
          </div>
        </div>
      </div>
    </>
  );
};

export default Testimonial;
