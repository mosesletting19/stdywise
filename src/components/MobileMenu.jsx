import React, { useEffect } from 'react';

const MobileMenu = ({ isOpen, onClose }) => {
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-white z-50 md:hidden">
      <div className="flex justify-between items-center p-4 border-b">
        <a href="#" className="flex items-center space-x-2 text-primary font-semibold" onClick={onClose}>
          <span className="material-symbols-outlined">school</span>
          <span className="text-lg font-poppins">StudyWise Agency</span>
        </a>
        <button onClick={onClose} className="text-primary">
          <span className="material-symbols-outlined">close</span>
        </button>
      </div>
      
      <div className="p-6 space-y-6">
        <a href="#" className="block font-poppins text-lg hover:text-primary transition-colors" onClick={onClose}>
          Home
        </a>
        <a href="#about" className="block font-poppins text-lg hover:text-primary transition-colors" onClick={onClose}>
          About
        </a>
        <a href="#services" className="block font-poppins text-lg hover:text-primary transition-colors" onClick={onClose}>
          Services
        </a>
        <a href="#destinations" className="block font-poppins text-lg hover:text-primary transition-colors" onClick={onClose}>
          Destinations
        </a>
        <a href="#contact" className="block font-poppins text-lg hover:text-primary transition-colors" onClick={onClose}>
          Contact
        </a>
        <button className="w-full bg-primary hover:bg-[#4575bb] text-white px-6 py-3 rounded-full font-poppins font-semibold uppercase text-sm transition-all duration-300">
          Apply Now
        </button>
      </div>
    </div>
  );
};

export default MobileMenu;