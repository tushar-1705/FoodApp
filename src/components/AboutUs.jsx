import React from "react";
import hotel1 from "../assets/hotel1.jpg";
import hotel2 from "../assets/hotel2.jpg";
import hotel3 from "../assets/hotel3.jpg";
import hotel4 from "../assets/hotel4.jpg";
import hotel5 from "../assets/hotel5.jpg";


const AboutUs = () => {
  return (
    <section id="about" className="bg-amber-50 py-12 px-4 md:px-20">
      <div className="max-w-6xl mx-auto">
        {/* Heading */}
        <div className="text-center mb-10">
          <h2 className="text-4xl font-bold text-pink-800 mb-4">About Us</h2>
          <p className="text-lg text-gray-700 max-w-3xl mx-auto">
            Welcome to <span className="font-semibold text-pink-700">Maharashtrian Rasoi</span>,
            where tradition meets taste. We serve authentic, home-style Maharashtrian food with love,
            passion, and fresh ingredients in a clean, cozy environment.
          </p>
        </div>

        {/* Image + Text */}
        <div className="flex flex-col md:flex-row items-center gap-10 mb-10">
          {/* Image */}
          <div className="w-full md:w-1/2">
            <img
              src={hotel1}
              alt="Our Restaurant"
              className="w-full h-auto rounded-xl shadow-lg object-cover"
            />
          </div>

          {/* Text */}
          <div className="w-full md:w-1/2">
            <p className="text-gray-700 text-lg leading-relaxed mb-4">
              Our journey began with a vision to bring traditional Maharashtrian recipes to life, using
              only the finest locally-sourced ingredients. Whether you're craving a spicy Kolhapuri
              Thali or a comforting Puran Poli, we’ve got something for everyone.
            </p>
            <p className="text-gray-700 text-lg leading-relaxed">
              Every dish tells a story – a celebration of Maharashtra’s rich culinary culture. Our chefs
              strive to give you a homely feel with every bite you take.
            </p>
          </div>
        </div>

        {/* Image Gallery */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <img src={hotel3} alt="Interior" className="rounded-lg shadow-md object-cover w-full h-56" />
          <img src={hotel5} alt="Food 1" className="rounded-lg shadow-md object-cover w-full h-56" />
          <img src={hotel2} alt="Ambience" className="rounded-lg shadow-md object-cover w-full h-56" />
          <img src={hotel4} alt="Chef Special" className="rounded-lg shadow-md object-cover w-full h-56" />
        </div>
      </div>
    </section>
  );
};

export default AboutUs;
