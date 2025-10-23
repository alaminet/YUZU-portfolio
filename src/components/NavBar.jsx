import React from "react";
import { FaRegUser } from "react-icons/fa";

const NavBar = () => {
  const navigation = [
    { name: "Home", href: "#home", key: "home", current: true },
    { name: "About", href: "#about", key: "about", current: false },
    { name: "Service", href: "#service", key: "service", current: false },
    { name: "Protfolio", href: "#protfolio", key: "protfolio", current: false },
    { name: "Pricing", href: "#pricing", key: "pricing", current: false },
    { name: "Contact", href: "#contact", key: "contact", current: false },
  ];
  return (
    <>
      <div className="">
        <div className="container py-4">
          <div className="flex justify-between">
            {/* logo */}
            <div className="flex align-middle">
              <p className="text-[50px] text-blue font-bold">YUzu</p>
            </div>
            {/* Menu */}
            <div>
              <ul className="flex gap-4">
                {navigation.map((item) => (
                  <li key={item.key}>
                    <a
                      className={`text-black block px-3 py-2 text-base font-medium relative before:content-[''] before:absolute before:top-[17px] before:left-[-4px] before:w-2 before:h-2  before:rounded-full hover:before:bg-blue ${
                        item.current ? "before:bg-blue" : "before:bg-old-gray"
                      }`}
                      href={item.href}>
                      {item.name}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
            {/* optional menu */}
            <div>
              <button className="flex items-center gap-2 px-3 py-2 bg-blue text-white rounded-md font-medium hover:bg-opacity-80">
                Hire Me <FaRegUser />
              </button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default NavBar;
