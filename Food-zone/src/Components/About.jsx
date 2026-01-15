import { useEffect, useState } from "react";

export default function About() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setShow(true), 200);
    return () => clearTimeout(timer);
  }, []);

  
  return (
    <section id="about" className="py-16 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 flex flex-col md:flex-row items-center gap-12">
        
        {/* Image Section */}
        <div
          className={`md:w-1/2 transform transition-all duration-700 ${
            show ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-10"
          }`}
        >
          <img
            src="https://images.unsplash.com/photo-1551218808-94e220e084d2"
            alt="Chef"
            className="rounded-2xl shadow-lg w-full object-cover"
          />
        </div>

        {/* Text Section */}
        <div
          className={`md:w-1/2 transform transition-all duration-700 delay-200 ${
            show ? "opacity-100 translate-x-0" : "opacity-0 translate-x-10"
          }`}
        >
          <h2 className="text-4xl font-bold text-gray-800">
            About <span className="text-red-600">FoodZone</span>
          </h2>

          <p className="mt-4 text-gray-600 leading-relaxed">
            At FoodZone, we believe great food brings people together. Our
            journey started with a passion for authentic flavors and fresh
            ingredients, served with love.
          </p>

          <p className="mt-4 text-gray-600 leading-relaxed">
            Our chefs craft each dish carefully to deliver unforgettable taste
            and quality, making every meal a special experience.
          </p>

          <button className="mt-6 bg-red-600 text-white px-6 py-3 rounded-full hover:bg-red-700 transition">
            Learn More
          </button>
        </div>
      </div>
    </section>
  );
}
