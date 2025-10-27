
import React from 'react';

export const Hero: React.FC = () => {
  return (
    <div className="relative bg-gray-900">
      <div className="absolute inset-0">
        <img
          className="w-full h-full object-cover"
          src="https://picsum.photos/seed/pakistan/1920/1080"
          alt="Pakistani landscape"
        />
        <div className="absolute inset-0 bg-green-900/50 mix-blend-multiply" />
      </div>
      <div className="relative max-w-7xl mx-auto py-24 px-4 sm:py-32 sm:px-6 lg:px-8 text-center">
        <h1 className="text-4xl font-extrabold tracking-tight text-white sm:text-5xl lg:text-6xl">
          Premium Pakistani Produce
        </h1>
        <p className="mt-6 text-xl text-green-100 max-w-3xl mx-auto">
          Delivering the finest agricultural and leather goods from the heart of Pakistan to the global market. Quality, reliability, and excellence in every shipment.
        </p>
        <div className="mt-10">
          <a
            href="#products"
            className="bg-amber-500 text-green-900 font-bold py-3 px-8 rounded-lg text-lg hover:bg-amber-400 focus:outline-none focus:ring-4 focus:ring-amber-300 transition-all duration-300 transform hover:scale-105"
          >
            Explore Our Products
          </a>
        </div>
      </div>
    </div>
  );
};
