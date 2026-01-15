import { Facebook, Instagram, Twitter } from "lucide-react";

export default function Footers() {
  return (
    <footer className="bg-gray-900 text-gray-300 pt-12">
      <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8">
        
        {/* Brand */}
        <div>
          <h2 className="text-2xl font-bold text-white">
            Food<span className="text-red-600">Zone</span>
          </h2>
          <p className="mt-4 text-sm text-gray-400">
            Serving delicious food made with love and the finest ingredients.
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="text-lg font-semibold text-white mb-4">
            Quick Links
          </h3>
          <ul className="space-y-2 text-sm">
            <li className="hover:text-red-500 cursor-pointer">Home</li>
            <li className="hover:text-red-500 cursor-pointer">Menu</li>
            <li className="hover:text-red-500 cursor-pointer">About</li>
            <li className="hover:text-red-500 cursor-pointer">Contact</li>
          </ul>
        </div>

        {/* Opening Hours */}
        <div>
          <h3 className="text-lg font-semibold text-white mb-4">
            Opening Hours
          </h3>
          <ul className="space-y-2 text-sm">
            <li>Mon - Fri: 10:00 AM - 10:00 PM</li>
            <li>Sat - Sun: 9:00 AM - 11:00 PM</li>
          </ul>
        </div>

        {/* Social Media */}
        <div>
          <h3 className="text-lg font-semibold text-white mb-4">
            Follow Us
          </h3>
          <div className="flex gap-4">
            <a className="hover:text-red-500 cursor-pointer">
              <Facebook />
            </a>
            <a className="hover:text-red-500 cursor-pointer">
              <Instagram />
            </a>
            <a className="hover:text-red-500 cursor-pointer">
              <Twitter />
            </a>
          </div>
        </div>
      </div>

      {/* Bottom */}
      <div className="border-t border-gray-700 mt-10 py-4 text-center text-sm text-gray-400">
        © {new Date().getFullYear()} FoodZone. All Rights Reserved.
      </div>
    </footer>
  );
}
