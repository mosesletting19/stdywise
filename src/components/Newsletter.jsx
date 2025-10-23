import React, { useState } from 'react';

const Newsletter = () => {
  const [email, setEmail] = useState('');
  const [isSubscribed, setIsSubscribed] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    // Here you would typically send the email to your backend
    console.log('Subscribing email:', email);
    setIsSubscribed(true);
    setEmail('');
    
    // Reset success message after 5 seconds
    setTimeout(() => setIsSubscribed(false), 5000);
  };

  const features = [
    {
      icon: "school",
      title: "Scholarship Alerts",
      description: "Get notified about new scholarship opportunities"
    },
    {
      icon: "event",
      title: "Deadline Reminders",
      description: "Never miss important application deadlines"
    },
    {
      icon: "travel_explore",
      title: "Destination Updates",
      description: "Latest news about study destinations"
    }
  ];

  return (
    <section className="py-16 bg-primary text-white">
      <div className="container mx-auto px-4 md:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl font-poppins font-bold mb-4">
            Stay Informed About Study Opportunities
          </h2>
          <p className="text-xl mb-8 opacity-90">
            Get the latest updates on scholarships, application deadlines, and study destinations
          </p>
          
          {isSubscribed ? (
            <div className="bg-green-500 text-white p-6 rounded-lg max-w-md mx-auto">
              <div className="flex items-center justify-center space-x-2">
                <span className="material-symbols-outlined">check_circle</span>
                <span className="text-lg font-poppins font-semibold">
                  Thank you for subscribing!
                </span>
              </div>
              <p className="mt-2">We'll keep you updated with the latest opportunities.</p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="max-w-md mx-auto">
              <div className="flex flex-col sm:flex-row gap-4">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email address"
                  className="flex-1 px-4 py-3 rounded-lg text-gray-800 focus:outline-none focus:ring-2 focus:ring-secondary"
                  required
                />
                <button
                  type="submit"
                  className="bg-secondary hover:bg-[#e54248] text-white px-8 py-3 rounded-lg font-poppins font-semibold transition-all duration-300 transform hover:scale-105 whitespace-nowrap"
                >
                  Subscribe Now
                </button>
              </div>
              <p className="text-sm mt-4 opacity-80">
                We respect your privacy. Unsubscribe at any time.
              </p>
            </form>
          )}
          
          <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            {features.map((feature, index) => (
              <div key={index} className="bg-white/10 p-6 rounded-lg backdrop-blur-sm">
                <span className="material-symbols-outlined text-4xl mb-4">{feature.icon}</span>
                <h3 className="font-poppins font-semibold mb-2">{feature.title}</h3>
                <p className="text-sm opacity-90">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Newsletter;