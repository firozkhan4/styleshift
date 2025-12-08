import React, { useState, useEffect } from 'react';
import { FaQuoteLeft, FaStar } from 'react-icons/fa';

const Testimonials = () => {
  const testimonials = [
    {
      id: 1,
      name: "Sarah Johnson",
      role: "Renter",
      text: "I rented a designer gown for my sister's wedding and saved hundreds compared to buying. The dress was in perfect condition and arrived right on time!",
      image: "https://images.unsplash.com/photo-1494790108755-2616b612b786?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80",
      rating: 5
    },
    {
      id: 2,
      name: "Michael Chen",
      role: "Lister",
      text: "I've made over $2,000 renting out clothes I wasn't wearing anymore. Styleshift handles all the logistics, so it's completely passive income for me.",
      image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80",
      rating: 5
    },
    {
      id: 3,
      name: "Emma Rodriguez",
      role: "Renter",
      text: "As a freelance consultant, I need professional attire for client meetings but don't want to buy expensive suits. Styleshift has been a game-changer!",
      image: "https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80",
      rating: 5
    }
  ];

  const [currentTestimonial, setCurrentTestimonial] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentTestimonial((prev) => (prev + 1) % testimonials.length);
    }, 5000);

    return () => clearInterval(interval);
  }, [testimonials.length]);

  const goToTestimonial = (index) => {
    setCurrentTestimonial(index);
  };

  return (
    <section className="section-padding">
      <div className="container-custom">
        <h2 className="text-3xl md:text-4xl font-bold text-center text-dark mb-12">
          What Our Community Says
        </h2>

        <div className="max-w-4xl mx-auto">
          <div className="bg-white rounded-2xl shadow-xl p-8 md:p-12 mb-10">
            <div className="flex items-center mb-8">
              <img
                src={testimonials[currentTestimonial].image}
                alt={testimonials[currentTestimonial].name}
                className="w-20 h-20 rounded-full object-cover mr-6"
              />
              <div>
                <h3 className="text-2xl font-bold text-dark">
                  {testimonials[currentTestimonial].name}
                </h3>
                <p className="text-gray">
                  {testimonials[currentTestimonial].role}
                </p>
                <div className="flex text-amber-500 mt-2">
                  {[...Array(testimonials[currentTestimonial].rating)].map((_, i) => (
                    <FaStar key={i} />
                  ))}
                </div>
              </div>
            </div>

            <div className="text-5xl text-primary/20 mb-6">
              <FaQuoteLeft />
            </div>

            <p className="text-xl text-gray italic">
              "{testimonials[currentTestimonial].text}"
            </p>
          </div>

          <div className="flex justify-center space-x-3">
            {testimonials.map((_, index) => (
              <button
                key={index}
                onClick={() => goToTestimonial(index)}
                className={`w-3 h-3 rounded-full transition-all ${currentTestimonial === index
                    ? 'bg-primary w-8'
                    : 'bg-gray/30 hover:bg-gray/50'
                  }`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
