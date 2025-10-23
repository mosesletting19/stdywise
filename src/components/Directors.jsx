import React from 'react';
import Daisy from '../assets/Daisy.jpg';
import Nancy from '../assets/Nancy.jpg';

const Directors = () => {
  const directors = [
    {
      name: "Daisy Koech",
      role: "Director",
      image: Daisy,
      quote:
        "Education is the passport to the future, and we're here to help you get that passport stamped with global experiences.",
    },
    {
      name: "Nancy Rugur",
      role: "Director",
      image: Nancy,
      quote:
        "Our mission is to transform Kenyan talents into global citizens through quality education and personalized guidance.",
    },
  ];

  return (
    <section className="py-16 bg-neutral-light">
      <div className="container mx-auto px-4 md:px-6 lg:px-8">
        <h2 className="text-3xl font-poppins font-bold text-center mb-12">
          Meet Our Directors
        </h2>

        <div className="flex flex-col md:flex-row items-center justify-center gap-8 md:gap-16">
          {directors.map((director, index) => (
            <div
              key={index}
              className="flex flex-col items-center max-w-xs text-center transform hover:scale-105 transition-transform duration-300"
            >
              <div className="w-48 h-48 rounded-full overflow-hidden border-4 border-primary mb-6 shadow-lg">
                <img
                  src={director.image}
                  alt={director.name}
                  className="w-full h-full object-cover"
                />
              </div>
              <h3 className="text-xl font-poppins font-semibold">
                {director.name}
              </h3>
              <p className="text-primary font-poppins mb-4">
                {director.role}
              </p>
              <p className="font-inter text-gray-700 italic">
                "{director.quote}"
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Directors;
