import React from 'react';

const Footer = () => {
  return (
    <footer className="bg-gray-800 text-white py-8">
      <div className="container mx-auto px-4 md:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-center">
          <div className="mb-4 md:mb-0">
            <div className="flex items-center space-x-2">
              <span className="material-symbols-outlined">school</span>
              <span className="text-lg font-poppins font-semibold">StudyWise Agency</span>
            </div>
            <p className="text-sm mt-2 text-gray-400">Your Gateway to World-Class Education</p>
          </div>
          <div>
            <p className="text-sm text-gray-400">&copy; {new Date().getFullYear()} StudyWise Agency. All rights reserved.</p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;