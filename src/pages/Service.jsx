import React from "react";
import { FaTools } from "react-icons/fa";

const Service = () => {
  return (
    <>
      <div className="container py-[80px] font-montserrat">
        <div>
          <div className="grid grid-cols-2 gap-5">
            <div>
              <div className="flex gap-3 items-center">
                <span className="w-8 h-8 rounded-md border flex items-center justify-center bg-purple text-white">
                  <FaTools />
                </span>
                <span className="font-medium tracking-wider">My Services</span>
              </div>
              <h2 className="text-4xl font-medium mt-5 pe-10">
                How Can I Help You to Achieve Your Goal? Let's Check it Out
              </h2>
            </div>

            <div className="flex gap-10">
              <div className="w-5 h-full  rounded-full  border-purple border">
                <span className="block w-full h-6 rounded-full bg-purple"></span>
              </div>
              <p>
                Lorem ipsum dolor sit amet consectetur, adipisicing elit. Minima
                aliquid voluptate minus delectus accusantium sunt eum omnis!
                Illum ab cumque eius quaerat ipsam accusamus quibusdam nemo
                voluptatibus, error pariatur omnis id quisquam veniam totam
                molestiae! Enim dolorem doloremque nulla earum.
              </p>
            </div>
          </div>
          <div className="grid grid-cols-[1fr,1fr,1fr] gap-5 pt-14 mt-14 mb-5">
            <div className="">
              <div className="hover:p-[1px] cursor-pointer h-[240px] rounded-2xl shadow-2xl bg-gradient-to-r from-blue via-purple to-red">
                <div className="px-5 py-8 h-full w-full rounded-2xl bg-white">
                  <p
                    className="text-6xl uppercase"
                    style={{
                      WebkitTextStroke: "1px black",
                      WebkitTextFillColor: "#fff",
                    }}>
                    01
                  </p>
                  <h2 className="text-xl font-semibold pt-4 pb-3">
                    Web Design Solution
                  </h2>
                  <p className="text-base">
                    Lorem, ipsum dolor sit amet consectetur adipisicing elit. In
                    necessitatibus rem neque laborum, laboriosam ea.
                  </p>
                </div>
              </div>
              <div className="hover:p-[1px] cursor-pointer h-[240px] rounded-2xl shadow-2xl bg-gradient-to-r from-blue via-purple to-red mt-5">
                <div className="px-5 py-8 h-full w-full rounded-2xl bg-white">
                  <p
                    className="text-6xl uppercase"
                    style={{
                      WebkitTextStroke: "1px black",
                      WebkitTextFillColor: "#fff",
                    }}>
                    04
                  </p>
                  <h2 className="text-xl font-semibold pt-4 pb-3">
                    Front-End Development
                  </h2>
                  <p className="text-base">
                    Lorem, ipsum dolor sit amet consectetur adipisicing elit. In
                    necessitatibus rem neque laborum, laboriosam ea.
                  </p>
                </div>
              </div>
            </div>
            <div className="-mt-10">
              <div className="hover:p-[1px] cursor-pointer h-[240px] rounded-2xl shadow-2xl bg-gradient-to-r from-blue via-purple to-red">
                <div className="px-5 py-8 h-full w-full rounded-2xl bg-white">
                  <p
                    className="text-6xl uppercase"
                    style={{
                      WebkitTextStroke: "1px black",
                      WebkitTextFillColor: "#fff",
                    }}>
                    02
                  </p>
                  <h2 className="text-xl font-semibold pt-4 pb-3">
                    Custom Web Aplications
                  </h2>
                  <p className="text-base">
                    Lorem, ipsum dolor sit amet consectetur adipisicing elit. In
                    necessitatibus rem neque laborum, laboriosam ea.
                  </p>
                </div>
              </div>
              <div className="hover:p-[1px] cursor-pointer h-[240px] rounded-2xl shadow-2xl bg-gradient-to-r from-blue via-purple to-red mt-5">
                <div className="px-5 py-8 h-full w-full rounded-2xl bg-white">
                  <p
                    className="text-6xl uppercase"
                    style={{
                      WebkitTextStroke: "1px black",
                      WebkitTextFillColor: "#fff",
                    }}>
                    05
                  </p>
                  <h2 className="text-xl font-semibold pt-4 pb-3">
                    Back-End Development
                  </h2>
                  <p className="text-base">
                    Lorem, ipsum dolor sit amet consectetur adipisicing elit. In
                    necessitatibus rem neque laborum, laboriosam ea.
                  </p>
                </div>
              </div>
            </div>
            <div className="">
              <div className="hover:p-[1px] cursor-pointer h-[240px] rounded-2xl shadow-2xl bg-gradient-to-r from-blue via-purple to-red">
                <div className="px-5 py-8 h-full w-full rounded-2xl bg-white">
                  <p
                    className="text-6xl uppercase"
                    style={{
                      WebkitTextStroke: "1px black",
                      WebkitTextFillColor: "#fff",
                    }}>
                    03
                  </p>
                  <h2 className="text-xl font-semibold pt-4 pb-3">
                    Website Bug Fixing
                  </h2>
                  <p className="text-base">
                    Lorem, ipsum dolor sit amet consectetur adipisicing elit. In
                    necessitatibus rem neque laborum, laboriosam ea.
                  </p>
                </div>
              </div>
              <div className="hover:p-[1px] cursor-pointer h-[240px] rounded-2xl shadow-2xl bg-gradient-to-r from-blue via-purple to-red mt-5">
                <div className="px-5 py-8 h-full w-full rounded-2xl bg-white">
                  <p
                    className="text-6xl uppercase"
                    style={{
                      WebkitTextStroke: "1px black",
                      WebkitTextFillColor: "#fff",
                    }}>
                    05
                  </p>
                  <h2 className="text-xl font-semibold pt-4 pb-3">
                    Database/API Intrigrations
                  </h2>
                  <p className="text-base">
                    Lorem, ipsum dolor sit amet consectetur adipisicing elit. In
                    necessitatibus rem neque laborum, laboriosam ea.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div>
          
        </div>
      </div>
    </>
  );
};

export default Service;
