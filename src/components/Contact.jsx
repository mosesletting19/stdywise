import React, { useState } from 'react';
import { FaFacebookF, FaInstagram, FaTwitter, FaWhatsapp } from 'react-icons/fa';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Form submitted:', formData);
    alert('Thank you for your message! We will get back to you soon.');
    setFormData({ name: '', email: '', message: '' });
  };

  return (
    <section id="contact" className="py-16 bg-[#fc5359] text-white">
      <div className="container mx-auto px-4 md:px-6 lg:px-8">
        <h2 className="text-3xl font-poppins font-bold text-center mb-12">Contact Us</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          
          {/* --- LEFT SIDE --- */}
          <div>
            <h3 className="text-xl font-poppins font-semibold mb-6">Get In Touch</h3>
            <div className="space-y-4">
              <div className="flex items-start">
                <span className="material-symbols-outlined mr-3 mt-1 text-[#5486cc]">email</span>
                <p className="font-inter">info@studywiseagency.com</p>
              </div>
              <div className="flex items-start">
                <span className="material-symbols-outlined mr-3 mt-1 text-[#5486cc]">call</span>
                <p className="font-inter">+254701557029 | +254724433907</p>
              </div>
              <div className="flex items-start">
                <span className="material-symbols-outlined mr-3 mt-1 text-[#5486cc]">location_on</span>
                <p className="font-inter">Fims Building, Oloo Street, 3rd Floor, Room C6, Eldoret, Kenya</p>
              </div>
            </div>

            {/* Social Media Icons */}
            <div className="mt-8 flex space-x-4">
              <a
                href="#"
                className="w-10 h-10 bg-white text-[#5486cc] rounded-full flex items-center justify-center hover:bg-[#5486cc] hover:text-white transition-all duration-300 shadow-md hover:scale-110"
              >
                <FaFacebookF className="text-lg" />
              </a>
              <a
                href="#"
                className="w-10 h-10 bg-white text-[#5486cc] rounded-full flex items-center justify-center hover:bg-[#5486cc] hover:text-white transition-all duration-300 shadow-md hover:scale-110"
              >
                <FaInstagram className="text-lg" />
              </a>
              <a
                href="#"
                className="w-10 h-10 bg-white text-[#5486cc] rounded-full flex items-center justify-center hover:bg-[#5486cc] hover:text-white transition-all duration-300 shadow-md hover:scale-110"
              >
                <FaTwitter className="text-lg" />
              </a>
              <a
                href="https://wa.me/254701557029"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 bg-white text-[#25D366] rounded-full flex items-center justify-center hover:bg-[#25D366] hover:text-white transition-all duration-300 shadow-md hover:scale-110"
              >
                <FaWhatsapp className="text-lg" />
              </a>
            </div>
          </div>

          {/* --- RIGHT SIDE (FORM) --- */}
          <div className="bg-white text-gray-800 p-6 rounded-lg shadow-lg">
            <h3 className="text-xl font-poppins font-semibold mb-6 text-[#5486cc]">Send Us a Message</h3>
            <form onSubmit={handleSubmit}>
              <div className="mb-4">
                <label htmlFor="name" className="block font-poppins font-medium mb-2">
                  Name
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#5486cc]"
                  placeholder="Your name"
                  required
                />
              </div>
              <div className="mb-4">
                <label htmlFor="email" className="block font-poppins font-medium mb-2">
                  Email
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#5486cc]"
                  placeholder="Your email"
                  required
                />
              </div>
              <div className="mb-4">
                <label htmlFor="message" className="block font-poppins font-medium mb-2">
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  rows="4"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#5486cc]"
                  placeholder="Your message"
                  required
                ></textarea>
              </div>
              <button
                type="submit"
                className="bg-[#5486cc] hover:bg-[#4575bb] text-white font-poppins font-semibold px-6 py-3 rounded-lg w-full transition-colors duration-300"
              >
                Send Message
              </button>
            </form>
          </div>
        </div>
      </div>

      {/* WhatsApp Floating Button */}
      <a
        href="https://wa.me/254701557029"
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-6 right-6 z-50 bg-green-500 text-white w-14 h-14 rounded-full flex items-center justify-center shadow-lg hover:bg-green-600 transition-colors duration-300 transform hover:scale-110"
      >
        <FaWhatsapp className="text-2xl" />
      </a>
    </section>
  );
};

export default Contact;
