import React from "react";
import backgroundImg from "../assets/map.png"; 

const Hero = () => {
  return (
    <section className="relative h-screen flex items-center justify-center">
      {/* Overlay */}
      <div className="absolute inset-0 bg-black/50 z-10"></div>

      {/* Background image */}
      <img
        src={backgroundImg}
        alt="World Map"
        className="absolute inset-0 w-full h-full object-cover"
      />

      {/* Content */}
      <div className="relative z-20 container-custom text-center">
        <div className="max-w-4xl mx-auto animate-fade-in">
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-white font-poppins mb-6 leading-tight">
            Your Gateway to <span className="text-gradient">World-Class</span> Education
          </h1>
          <p className="text-xl md:text-2xl text-white/90 font-inter mb-8 max-w-2xl mx-auto">
            We'll hold your hand all the way to your dream university.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <button className="btn-primary text-base px-8 py-4">
              Explore Programs
            </button>
            <button className="btn-outline text-base px-8 py-4">
              Download Country Guides
            </button>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-20 animate-bounce-slow">
        <span className="material-symbols-outlined text-white text-4xl">expand_more</span>
      </div>
    </section>
  );
};

export default Hero;
