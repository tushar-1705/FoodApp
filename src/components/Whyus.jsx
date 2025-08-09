import React from "react";

const Whyus = () => {
  return (
    <div className="w-full bg-amber-50  py-12 px-6 text-center">
  <h2 className="text-4xl font-extrabold text-pink-800 mb-8">Why Choose Us?</h2>
  
  <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4 max-w-6xl mx-auto">
    {/* Fresh Ingredients */}
    <div className="bg-white rounded-2xl p-6 shadow hover:scale-105 transition-transform duration-300">
      <div className="text-4xl mb-2">🌿</div>
      <h3 className="text-xl font-bold text-pink-800">Fresh Ingredients</h3>
      <p className="text-gray-600 mt-2">We use only farm-fresh and organic produce to ensure authentic taste.</p>
    </div>
    
    {/* Master Chef */}
    <div className="bg-white rounded-2xl p-6 shadow hover:scale-105 transition-transform duration-300">
      <div className="text-4xl mb-2">👨‍🍳</div>
      <h3 className="text-xl font-bold text-pink-800">Master Chef</h3>
      <p className="text-gray-600 mt-2">Our experienced chefs bring out the true flavors of Maharashtra.</p>
    </div>
    
    {/* Clean Kitchen */}
    <div className="bg-white rounded-2xl p-6 shadow hover:scale-105 transition-transform duration-300">
      <div className="text-4xl mb-2">🧼</div>
      <h3 className="text-xl font-bold text-pink-800">Clean Kitchen</h3>
      <p className="text-gray-600 mt-2">We follow strict hygiene standards to serve you safe & healthy meals.</p>
    </div>
    
    {/* Customer Trust */}
    <div className="bg-white rounded-2xl p-6 shadow hover:scale-105 transition-transform duration-300">
      <div className="text-4xl mb-2">⭐</div>
      <h3 className="text-xl font-bold text-pink-800">Customer Trust</h3>
      <p className="text-gray-600 mt-2">Trusted by 500+ happy customers every month for our quality and service.</p>
    </div>
  </div>
</div>

  );
};

export default Whyus;
