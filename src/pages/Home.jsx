import React from "react";
import Banner from "../components/Banner";
import NavBar from "../components/NavBar";
import bannerImage from "../assets/images/banner_backgroud.png";

const Home = () => {
  return (
    <>
      <div className="relative">
        <img className="absolute -z-10 w-full" src={bannerImage} alt="banner" />
        <NavBar />
        <Banner />
      </div>
    </>
  );
};

export default Home;
