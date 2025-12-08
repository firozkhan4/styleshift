import React from 'react';
import { FaCheckCircle, FaDollarSign, FaShieldAlt, FaTruck, FaChartLine } from 'react-icons/fa';

const ListSection = () => {
  const benefits = [
    {
      icon: <FaDollarSign />,
      title: 'Set your own prices',
      description: 'You decide how much to charge for your items'
    },
    {
      icon: <FaShieldAlt />,
      title: 'Item protection',
      description: 'We provide insurance for your listed items'
    },
    {
      icon: <FaTruck />,
      title: 'Free pickup & delivery',
      description: 'We handle all logistics and cleaning'
    },
    {
      icon: <FaChartLine />,
      title: 'Track your earnings',
      description: 'Easy dashboard to monitor your income'
    }
  ];

  return (
    <section id="list" className="section-padding bg-light">
      <div className="container-custom">
        <div className="flex flex-col lg:flex-row items-center justify-between">
          <div className="lg:w-1/2 mb-12 lg:mb-0 lg:pr-12">
            <h2 className="text-3xl md:text-4xl font-bold text-dark mb-6">
              List Your Clothes & Earn Money
            </h2>
            <p className="text-lg text-gray mb-8">
              Turn your closet into cash. List your designer or gently used items for rent and earn passive income. We handle logistics, payments, and cleaning.
            </p>

            <div className="space-y-6 mb-10">
              {benefits.map((benefit, index) => (
                <div key={index} className="flex items-start">
                  <div className="text-success text-2xl mr-4 mt-1">
                    <FaCheckCircle />
                  </div>
                  <div>
                    <h4 className="font-bold text-dark mb-1">{benefit.title}</h4>
                    <p className="text-gray">{benefit.description}</p>
                  </div>
                </div>
              ))}
            </div>

            <button className="btn btn-secondary px-10">
              Start Listing Now
            </button>
          </div>

          <div className="lg:w-1/2">
            <img
              src="https://images.unsplash.com/photo-1558769132-cb1a40ed0ada?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80"
              alt="Person organizing clothes"
              className="rounded-xl shadow-2xl w-full h-auto"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default ListSection;
