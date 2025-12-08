import React, { useState } from 'react';
import { FaStar, FaShoppingBag } from 'react-icons/fa';

const FeaturedStyles = () => {
  const [activeCategory, setActiveCategory] = useState('all');

  const categories = [
    { id: 'all', name: 'All' },
    { id: 'evening', name: 'Evening Wear' },
    { id: 'casual', name: 'Casual' },
    { id: 'business', name: 'Business' },
    { id: 'accessories', name: 'Accessories' }
  ];

  const styles = [
    {
      id: 1,
      image: 'https://images.unsplash.com/photo-1595777457583-95e059d581b8?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      title: 'Elegant Black Gown',
      description: 'Perfect for galas and formal events. Size M.',
      price: '$45/week',
      category: 'evening',
      rating: 4.9
    },
    {
      id: 2,
      image: 'https://images.unsplash.com/photo-1523381210434-271e8be1f52b?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      title: 'Designer Business Suit',
      description: 'Premium wool suit for important meetings. Size L.',
      price: '$60/week',
      category: 'business',
      rating: 4.7
    },
    {
      id: 3,
      image: 'https://images.unsplash.com/photo-1490481651871-ab68de25d43d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      title: 'Casual Summer Set',
      description: 'Light and breezy for daytime outings. Size S.',
      price: '$25/week',
      category: 'casual',
      rating: 4.8
    },
    {
      id: 4,
      image: 'https://images.unsplash.com/photo-1539109136881-3be0616acf4b?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      title: 'Designer Handbag',
      description: 'Luxury leather handbag for any occasion.',
      price: '$35/week',
      category: 'accessories',
      rating: 4.9
    }
  ];

  const filteredStyles = activeCategory === 'all'
    ? styles
    : styles.filter(style => style.category === activeCategory);

  return (
    <section id="styles" className="section-padding">
      <div className="container-custom">
        <h2 className="text-3xl md:text-4xl font-bold text-center text-dark mb-12">
          Featured Styles
        </h2>

        <div className="flex flex-wrap justify-center gap-4 mb-12">
          {categories.map(category => (
            <button
              key={category.id}
              onClick={() => setActiveCategory(category.id)}
              className={`px-6 py-3 rounded-full font-semibold transition-all ${activeCategory === category.id
                ? 'bg-primary text-white'
                : 'bg-light text-dark hover:bg-primary/10'
                }`}
            >
              {category.name}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
          {filteredStyles.map(style => (
            <div
              key={style.id}
              className="bg-white rounded-xl overflow-hidden shadow-lg hover:-translate-y-2 transition-transform duration-300"
            >
              <div className="h-64 overflow-hidden">
                <img
                  src={style.image}
                  alt={style.title}
                  className="w-full h-full object-cover hover:scale-110 transition-transform duration-500"
                />
              </div>
              <div className="p-6">
                <div className="flex justify-between items-start mb-3">
                  <h3 className="text-xl font-bold text-dark">{style.title}</h3>
                  <div className="flex items-center text-amber-500">
                    <FaStar className="mr-1" />
                    <span className="font-semibold">{style.rating}</span>
                  </div>
                </div>
                <p className="text-gray mb-4">{style.description}</p>
                <div className="flex justify-between items-center">
                  <span className="text-xl font-bold text-primary">{style.price}</span>
                  <button className="btn btn-primary py-2 px-6">
                    <FaShoppingBag className="mr-2" />
                    Rent Now
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center">
          <button className="btn btn-primary px-10">
            Browse All Styles
          </button>
        </div>
      </div>
    </section>
  );
};

export default FeaturedStyles
