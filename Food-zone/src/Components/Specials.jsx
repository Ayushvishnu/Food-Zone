const specialsData = [
  {
    id: 1,
    name: "Cheese Burst Pizza",
    price: 349,
    image:
      "src/assets/Cheese-Burst-Pizza.webp",
    tag: "Best Seller",
  },
  {
    id: 2,
    name: "Grilled Chicken",
    price: 399,
    image:
      "src/assets/Grill-chicken.jpg",
    tag: "Chef's Choice",
  },
  {
    id: 3,
    name: "Chocolate Dessert",
    price: 199,
    image:
      "src/assets/Chocolate-Dessert.avif",
    tag: "Popular",
  },
];

export default function Specials() {
  return (
    <section className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4">
        
        {/* Section Title */}
        <h2 className="text-4xl font-bold text-center text-gray-800">
          Featured <span className="text-red-600">Dishes</span>
        </h2>

        {/* Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8 mt-12">
          {specialsData.map((item) => (
            <div
              key={item.id}
              className="relative bg-white rounded-2xl shadow-md overflow-hidden group hover:shadow-xl transition"
            >
              {/* Badge */}
              <span className="absolute top-4 left-4 bg-red-600 text-white text-sm px-3 py-1 rounded-full z-10">
                {item.tag}
              </span>

              {/* Image */}
              <div className="overflow-hidden">
                <img
                  src={item.image}
                  alt={item.name}
                  className="h-56 w-full object-cover group-hover:scale-110 transition duration-500"
                />
              </div>

              {/* Content */}
              <div className="p-5 text-center">
                <h3 className="text-xl font-semibold text-gray-800">
                  {item.name}
                </h3>
                <p className="text-red-600 font-bold mt-2">
                  ₹{item.price}
                </p>

                <button className="mt-4 bg-red-600 text-white px-6 py-2 rounded-full hover:bg-red-700 transition">
                  Order Now
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
