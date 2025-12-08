import React from 'react';
import { FaArrowRight } from 'react-icons/fa';

const CTA = () => {
  return (
    <section className="bg-gradient-to-r from-primary to-[#8a84ff] text-white py-20">
      <div className="container-custom text-center">
        <h2 className="text-3xl md:text-5xl font-bold mb-6">
          Join the Fashion Revolution
        </h2>
        <p className="text-xl opacity-90 max-w-3xl mx-auto mb-10">
          Whether you want to refresh your wardrobe without the commitment or earn money from clothes you're not wearing, Styleshift makes it simple and sustainable.
        </p>
        <div className="flex flex-col sm:flex-row justify-center space-y-6 sm:space-y-0 sm:space-x-8">
          <button className="btn bg-white text-primary hover:bg-white/90 px-10">
            Sign Up to Rent <FaArrowRight className="ml-2" />
          </button>
          <button className="btn border-2 border-white text-white hover:bg-white hover:text-primary px-10">
            Learn About Listing <FaArrowRight className="ml-2" />
          </button>
        </div>
      </div>
    </section>
  );
};

export default CTA;
