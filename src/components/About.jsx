import React from 'react';

const About = () => {
  const stats = [
    { flag: "🇬🇧", count: 20, country: "United Kingdom" },
    { flag: "🇩🇪", count: 9, country: "Germany" },
    { flag: "🇦🇺", count: 30, country: "Australia" }
  ];

  return (
    <section id="about" className="py-16 bg-white">
      <div className="container mx-auto px-4 md:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <div className="grid grid-cols-2 gap-4">
            <img 
              src="https://images.unsplash.com/photo-1633192603266-331a864bbce6?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3MzkyNDZ8MHwxfHNlYXJjaHwxfHxzdHVkZW50JTIwdHJhdmVsaW5nfGVufDB8fHx8MTc2MDYxNDAyOHww&ixlib=rb-4.1.0&q=80&w=1080" 
              alt="Student with suitcase" 
              className="rounded-lg shadow-lg h-48 object-cover w-full transform hover:scale-105 transition-transform duration-300" 
            />
            <img  
              src="https://images.unsplash.com/photo-1627556704290-2b1f5853ff78?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1887&q=80" 
              alt="Graduation photo" 
              className="rounded-lg shadow-lg h-48 object-cover w-full transform hover:scale-105 transition-transform duration-300" 
            />
            <img 
              src="https://images.unsplash.com/photo-1577896851231-70ef18881754?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80" 
              alt="Consultant meeting" 
              className="rounded-lg shadow-lg h-48 object-cover w-full transform hover:scale-105 transition-transform duration-300" 
            />
            <img 
              src="https://images.unsplash.com/photo-1517486808906-6ca8b3f04846?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3MzkyNDZ8MHwxfHNlYXJjaHwxfHxpbnRlcm5hdGlvbmFsJTIwc3R1ZGVudHN8ZW58MHx8fHwxNzYwNjE0MDYyfDA&ixlib=rb-4.1.0&q=80&w=1080" 
              alt="Students celebrating" 
              className="rounded-lg shadow-lg h-48 object-cover w-full transform hover:scale-105 transition-transform duration-300" 
            />
          </div>
          <div className="pl-0 md:pl-6 border-l-0 md:border-l-4 border-primary">
            <h2 className="text-3xl font-poppins font-bold mb-6">About StudyWise</h2>
            <p className="text-lg font-inter mb-6">
              Based in Eldoret, Kenya, we help students secure admissions in the UK, Germany, 
              and Australia. Over 50 successful placements and counting!
            </p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-8">
              {stats.map((stat, index) => (
                <div key={index} className="bg-neutral-light p-6 rounded-lg text-center transform hover:translate-y-[-5px] transition-transform duration-300">
                  <p className="text-xl mb-2">{stat.flag}</p>
                  <h3 className="text-3xl font-bold font-poppins text-primary">{stat.count}</h3>
                  <p className="font-inter">Students → {stat.country}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;