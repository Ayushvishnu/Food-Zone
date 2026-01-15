import { Star } from "lucide-react";

const testimonialsData = [
  {
    id: 1,
    name: "Rahul Sharma",
    role: "Food Blogger",
    review:
      "Amazing food and great service! The taste was absolutely delicious and the delivery was super fast.",
    rating: 5,
    image: "https://randomuser.me/api/portraits/men/32.jpg",
  },
  {
    id: 2,
    name: "Ananya Patel",
    role: "Customer",
    review:
      "Loved the ambiance and quality of food. Definitely visiting again with my family!",
    rating: 4,
    image: "https://randomuser.me/api/portraits/women/45.jpg",
  },
  {
    id: 3,
    name: "Arjun Verma",
    role: "Chef",
    review:
      "Top-notch ingredients and excellent presentation. Highly recommended!",
    rating: 5,
    image: "https://randomuser.me/api/portraits/men/76.jpg",
  },
];

export default function Testimonials() {
  return (
    <section className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4">

        {/* Section Title */}
        <h2 className="text-4xl font-bold text-center text-gray-800">
          What Our <span className="text-red-600">Customers Say</span>
        </h2>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8 mt-12">
          {testimonialsData.map((item) => (
            <div
              key={item.id}
              className="bg-gray-50 rounded-2xl shadow-md p-6 hover:shadow-xl hover:-translate-y-2 transition duration-300"
            >
              {/* User Info */}
              <div className="flex items-center gap-4 mb-4">
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-14 h-14 rounded-full object-cover"
                />
                <div>
                  <h3 className="text-lg font-semibold text-gray-800">
                    {item.name}
                  </h3>
                  <p className="text-sm text-gray-500">
                    {item.role}
                  </p>
                </div>
              </div>

              {/* Review */}
              <p className="text-gray-600 text-sm leading-relaxed">
                "{item.review}"
              </p>

              {/* Rating */}
              <div className="flex mt-4">
                {Array.from({ length: item.rating }).map((_, i) => (
                  <Star
                    key={i}
                    size={18}
                    className="text-yellow-400 fill-yellow-400"
                  />
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
