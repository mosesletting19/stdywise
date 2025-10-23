import React, { useState } from 'react';
import UKPDF from '../assets/UK.pdf';
import AustraliaPDF from '../assets/Australia.pdf';

// Country images
import UKImage from '../assets/uk.jpeg';
import GermanyImage from '../assets/germany.jpeg';
import AustraliaImage from '../assets/australia.jpeg';

const Destinations = () => {
  const [openDestination, setOpenDestination] = useState(null);

  const destinations = [
    { 
      image: UKImage,
      country: "United Kingdom", 
      description: "Home to world-renowned universities like Oxford and Cambridge, offering prestigious degrees recognized globally.",
      requirements: "UK Student Visa Requirements PDF",
      pdf: UKPDF
    },
    { 
      image: GermanyImage,
      country: "Germany", 
      description: "Known for excellent engineering programs, low or no tuition fees, and vibrant cultural experiences.",
      requirements: "Germany Student Visa Requirements PDF",
      pdf: null
    },
    { 
      image: AustraliaImage,
      country: "Australia", 
      description: "Features top-tier education with a relaxed lifestyle, diverse environments, and post-study work opportunities.",
      requirements: "Australia Student Visa Requirements PDF",
      pdf: AustraliaPDF
    }
  ];

  const toggleDestination = (index) => {
    setOpenDestination(openDestination === index ? null : index);
  };

  const handleDownload = (pdfFile, fileName) => {
    const link = document.createElement("a");
    link.href = pdfFile;
    link.download = fileName;
    link.click();
  };

  return (
    <section id="destinations" className="py-16 bg-white">
      <div className="container mx-auto px-4 md:px-6 lg:px-8">
        <h2 className="text-3xl font-poppins font-bold text-center mb-12">
          Study Destinations
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {destinations.map((destination, index) => (
            <div key={index} className="group cursor-pointer">
              <div
                onClick={() => toggleDestination(index)}
                className={`bg-white shadow-md hover:shadow-lg rounded-lg overflow-hidden transition-all duration-300 transform hover:scale-105 ${
                  openDestination === index ? 'border-b-4 border-primary' : ''
                }`}
              >
                {/* Country image */}
                <img
                  src={destination.image}
                  alt={`${destination.country} landscape`}
                  className="w-full h-48 object-cover"
                />

                {/* Country name */}
                <div className="p-6">
                  <h3 className="text-xl font-poppins font-semibold text-center">
                    {destination.country}
                  </h3>
                  <div className="mt-4 w-8 h-1 bg-secondary rounded-full mx-auto group-hover:bg-primary transition-colors duration-300"></div>
                </div>
              </div>

              {openDestination === index && (
                <div className="p-6 bg-neutral-light rounded-b-lg mt-1 animate-fadeIn">
                  <p className="font-inter mb-6">{destination.description}</p>

                  {destination.pdf ? (
                    <button
                      onClick={() =>
                        handleDownload(destination.pdf, destination.requirements)
                      }
                      className="flex items-center justify-center bg-primary hover:bg-[#4575bb] text-white px-6 py-3 rounded-full w-full font-poppins font-semibold transition-all duration-300"
                    >
                      <span className="material-symbols-outlined mr-2">download</span>
                      Download {destination.requirements}
                    </button>
                  ) : (
                    <p className="text-center text-gray-600 font-poppins italic bg-gray-100 rounded-full py-3">
                      📄 {destination.requirements} — Coming Soon
                    </p>
                  )}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Destinations;
