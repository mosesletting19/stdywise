import React from 'react';

const Services = () => {
  const services = [
    { icon: "flight", title: "Passport Application", text: "We guide you through the entire passport application process for smooth international travel." },
    { icon: "account_balance", title: "Visa Application Guidance", text: "Expert guidance to navigate complex visa requirements and increase approval chances." },
    { icon: "school", title: "Career Counselling", text: "Discover the perfect academic path aligned with your skills, interests, and career aspirations." },
    { icon: "home", title: "Accommodation Booking", text: "Secure comfortable and affordable housing options near your chosen institution." },
    { icon: "description", title: "Statement of Purpose", text: "Craft compelling personal statements that showcase your unique qualifications and motivation." },
    { icon: "favorite", title: "Counselling Services", text: "Ongoing support to address concerns and ensure your academic journey remains on track." }
  ];

  return (
    <section id="services" className="py-16 bg-neutral-light">
      <div className="container mx-auto px-4 md:px-6 lg:px-8">
        <h2 className="text-3xl font-poppins font-bold text-center mb-12">Our Services</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, index) => (
            <div key={index} className="bg-white p-6 rounded-lg shadow-md hover:shadow-lg group transition-all duration-300 transform hover:-translate-y-2 hover:border-l-4 hover:border-secondary">
              <div className="bg-primary/10 w-16 h-16 rounded-full flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors duration-300">
                <span className="material-symbols-outlined text-primary text-3xl">{service.icon}</span>
              </div>
              <h3 className="text-xl font-poppins font-semibold mb-3">{service.title}</h3>
              <p className="font-inter text-gray-700">{service.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;