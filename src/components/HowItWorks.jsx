import React from 'react';
import { FaSearch, FaCalendarAlt, FaTruck, FaReply } from 'react-icons/fa';

const HowItWorks = () => {
  const steps = [
    {
      icon: <FaSearch />,
      title: 'Browse & Select',
      description: 'Explore thousands of designer pieces from our community. Filter by style, size, occasion, or price.'
    },
    {
      icon: <FaCalendarAlt />,
      title: 'Choose Duration',
      description: 'Rent for 4 days, a week, or longer. You choose what works for your schedule and occasion.'
    },
    {
      icon: <FaTruck />,
      title: 'Receive & Wear',
      description: 'We deliver cleaned and pressed clothes right to your door. Wear, shine, and enjoy your event.'
    },
    {
      icon: <FaReply />,
      title: 'Return & Repeat',
      description: 'Send back with our prepaid return label. We handle cleaning. You move on to your next look.'
    }
  ];

  return (
    <section id="how-it-works" className="section-padding bg-light">
      <div className="container-custom">
        <h2 className="text-3xl md:text-4xl font-bold text-center text-dark mb-12">
          How Styleshift Works
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {steps.map((step, index) => (
            <div
              key={index}
              className="bg-white p-8 rounded-xl shadow-lg hover:-translate-y-2 transition-transform duration-300 text-center"
            >
              <div className="w-20 h-20 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-6">
                <div className="text-3xl text-primary">
                  {step.icon}
                </div>
              </div>
              <h3 className="text-xl font-bold text-dark mb-4">
                {step.title}
              </h3>
              <p className="text-gray">
                {step.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;
