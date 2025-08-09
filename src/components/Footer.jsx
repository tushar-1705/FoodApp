import React from 'react'

const Footer = () => {
  return (
    <footer className="bg-pink-800 text-white py-8 px-6 ">
  <div className="max-w-6xl mx-auto grid md:grid-cols-3 gap-8">
    
    {/* Brand Info */}
    <div>
      <h2 className="text-2xl font-bold text-amber-400">Maharashtrian Rasoi</h2>
      <p className="mt-2 text-gray-200 text-sm">
        Authentic Veg & Non-Veg Maharashtrian Thalis cooked with love and tradition.
      </p>
    </div>

    {/* Quick Links */}
    <div>
      <h3 className="text-lg font-semibold mb-3 text-amber-300">Quick Links</h3>
      <ul className="space-y-2 text-sm">
        <li><a href="#" className="hover:text-amber-400 transition">Home</a></li>
        <li><a href="#" className="hover:text-amber-400 transition">Menu</a></li>
        <li><a href="#" className="hover:text-amber-400 transition">Why Us</a></li>
        <li><a href="#" className="hover:text-amber-400 transition">Contact</a></li>
      </ul>
    </div>

    {/* Contact */}
    <div>
      <h3 className="text-lg font-semibold mb-3 text-amber-300">Contact Us</h3>
      <p className="text-sm">📍 Mumbai, Maharashtra</p>
      <p className="text-sm">📞 +91 87 67 44 XX XX</p>
      <p className="text-sm">✉️ info@maharashtrianrasoi.com</p>
    </div>
  </div>

  {/* Bottom Bar */}
  <div className="border-t border-amber-10 mt-8 pt-4 text-center text-gray-300 text-sm">
    © 2025 Maharashtrian Rasoi. All rights reserved.
  </div>
</footer>

  )
}

export default Footer
