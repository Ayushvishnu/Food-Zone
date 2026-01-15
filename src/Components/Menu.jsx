import { useState } from "react";
import menuData from "../data/menuData";
import FoodCard from "./FoodCard";

export default function Menu() {
  const [category, setCategory] = useState("all");

  const filteredMenu =
    category === "all"
      ? menuData
      : menuData.filter((item) => item.category === category);

  return (
    <section id="menu" className="py-16 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4">
        
        {/* Title */}
        <h2 className="text-4xl font-bold text-center text-gray-800">
          Our <span className="text-red-600">Menu</span>
        </h2>

        {/* Category Buttons */}
        <div className="flex justify-center gap-4 mt-8 flex-wrap">
          {["all", "veg", "non-veg", "drinks"].map((cat) => (
            <button
              key={cat}
              onClick={() => setCategory(cat)}
              className={`px-6 py-2 rounded-full border transition
                ${
                  category === cat
                    ? "bg-red-600 text-white"
                    : "bg-white text-gray-700 hover:bg-red-100"
                }`}
            >
              {cat.toUpperCase()}
            </button>
          ))}
        </div>

        {/* Food Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8 mt-12 
        ">
          {filteredMenu.map((item) => (
            <FoodCard key={item.id} item={item} />
          ))}
        </div>
      </div>
    </section>
  );
}
