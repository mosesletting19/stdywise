import React from "react";
import logo from "../assets/logo.jpg"; 

const Navbar = ({ onMenuToggle }) => {
  return (
    <nav className="sticky top-0 bg-white shadow-md z-50 py-3 px-4 md:px-6 lg:px-8">
      <div className="container mx-auto flex justify-between items-center">
        {/* Logo Section */}
        <a href="#" className="flex items-center space-x-3 text-primary font-semibold">
          <img
            src={logo}
            alt="StudyWise Logo"
            className="w-10 h-10 object-cover"     />
          <span className="text-lg font-poppins font-semibold text-[#5486cc]">
            StdyWise
          </span>
        </a>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center space-x-6">
          <a
            href="#"
            className="font-poppins hover:text-[#5486cc] transition-colors duration-300"
          >
            Home
          </a>
          <a
            href="#about"
            className="font-poppins hover:text-[#5486cc] transition-colors duration-300"
          >
            About
          </a>
          <a
            href="#services"
            className="font-poppins hover:text-[#5486cc] transition-colors duration-300"
          >
            Services
          </a>
          <a
            href="#destinations"
            className="font-poppins hover:text-[#5486cc] transition-colors duration-300"
          >
            Destinations
          </a>
          <a
            href="#contact"
            className="font-poppins hover:text-[#5486cc] transition-colors duration-300"
          >
            Contact
          </a>
          <button className="bg-[#5486cc] hover:bg-[#4575bb] text-white px-6 py-2 rounded-full font-poppins font-semibold uppercase text-sm transition-all duration-300 transform hover:scale-105">
            Apply Now
          </button>
        </div>

        {/* Mobile Menu Button */}
        <div className="md:hidden">
          <button onClick={onMenuToggle} className="text-[#5486cc]">
            <span className="material-symbols-outlined text-3xl">menu</span>
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
