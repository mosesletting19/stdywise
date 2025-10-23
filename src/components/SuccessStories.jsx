import React, { useState, useEffect } from "react";
import tenaiImg from "../assets/tenai.jpg";
import laurynImg from "../assets/Lauryn.jpg";
import jepkororImg from "../assets/Jepkoror.jpg";

const SuccessStories = () => {
  const [currentSlide, setCurrentSlide] = useState(0);

  const testimonials = [
    {
      id: 1,
      name: "Lonidah Tenai",
      country: "🇬🇧 United Kingdom",
      university: "Middlesex University",
      program: "International Business Management",
      testimonial:
        "StudyWise helped me secure my admission at Middlesex University with ease. Their team was supportive throughout my entire application journey!",
      image: tenaiImg,
    },
    {
      id: 2,
      name: "Lauryn Korir",
      country: "🇬🇧 United Kingdom",
      university: "Anglia Ruskin University",
      program: "Nursing and Health Sciences",
      testimonial:
        "The process seemed overwhelming at first, but StudyWise made it smooth and stress-free. I'm grateful to be studying in the UK today!",
      image: laurynImg,
    },
    {
      id: 3,
      name: "Sharon Jepkoror",
      country: "🇬🇧 United Kingdom",
      university: "Middlesex University",
      program: "Business Administration",
      testimonial:
        "Thanks to StudyWise, I achieved my goal of studying abroad. Their guidance was professional and personalized at every step.",
      image: jepkororImg,
    },
  ];

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % testimonials.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  useEffect(() => {
    const interval = setInterval(() => {
      nextSlide();
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section className="py-16 bg-white">
      <div className="container mx-auto px-4 md:px-6 lg:px-8">
        <h2 className="text-3xl font-poppins font-bold text-center mb-4">
          Success Stories
        </h2>
        <p className="text-lg text-gray-600 text-center mb-12 max-w-2xl mx-auto">
          Hear from our students who have successfully pursued their dreams abroad
        </p>

        <div className="max-w-4xl mx-auto">
          <div className="relative bg-neutral-light rounded-2xl p-8 md:p-12 shadow-lg">
            <div className="text-center">
              <div className="w-24 h-24 mx-auto mb-6 rounded-full overflow-hidden border-4 border-primary shadow-md">
                <img
                  src={testimonials[currentSlide].image}
                  alt={testimonials[currentSlide].name}
                  className="w-full h-full object-cover"
                />
              </div>

              <div className="text-2xl mb-3">{testimonials[currentSlide].country}</div>

              <h3 className="text-xl font-poppins font-semibold mb-1">
                {testimonials[currentSlide].name}
              </h3>

              <p className="text-primary font-poppins font-medium mb-3">
                {testimonials[currentSlide].university}
              </p>

              <p className="text-gray-700 italic mb-5 text-lg">
                "{testimonials[currentSlide].testimonial}"
              </p>

              <p className="text-sm text-gray-600">
                Program: {testimonials[currentSlide].program}
              </p>
            </div>

            {/* Navigation Arrows */}
            <button
              onClick={prevSlide}
              className="absolute left-4 top-1/2 transform -translate-y-1/2 bg-white w-10 h-10 rounded-full shadow-md flex items-center justify-center hover:bg-primary hover:text-white transition-colors"
            >
              <span className="material-symbols-outlined">chevron_left</span>
            </button>

            <button
              onClick={nextSlide}
              className="absolute right-4 top-1/2 transform -translate-y-1/2 bg-white w-10 h-10 rounded-full shadow-md flex items-center justify-center hover:bg-primary hover:text-white transition-colors"
            >
              <span className="material-symbols-outlined">chevron_right</span>
            </button>

            {/* Dots Indicator */}
            <div className="flex justify-center space-x-2 mt-8">
              {testimonials.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentSlide(index)}
                  className={`w-3 h-3 rounded-full transition-colors ${
                    index === currentSlide ? "bg-primary" : "bg-gray-300"
                  }`}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default SuccessStories;
