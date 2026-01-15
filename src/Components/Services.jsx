import { Truck, Utensils, Users, ShieldCheck } from "lucide-react";

const servicesData = [
  {
    id: 1,
    title: "Fast Delivery",
    desc: "Hot and fresh food delivered to your doorstep.",
    icon: <Truck size={40} />,
  },
  {
    id: 2,
    title: "Dine-In",
    desc: "Enjoy a cozy and comfortable dining experience.",
    icon: <Utensils size={40} />,
  },
  {
    id: 3,
    title: "Catering",
    desc: "Perfect catering services for all your events.",
    icon: <Users size={40} />,
  },
  {
    id: 4,
    title: "Hygiene & Quality",
    desc: "Prepared with the highest quality standards.",
    icon: <ShieldCheck size={40} />,
  },
];

export default function Services() {
  return (
    <section className="py-16 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4">
        
        {/* Section Title */}
        <h2 className="text-4xl font-bold text-center text-gray-800">
          Our <span className="text-red-600">Services</span>
        </h2>

        {/* Services Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8 mt-12">
          {servicesData.map((service) => (
            <div
              key={service.id}
              className="bg-white rounded-2xl shadow-md p-6 text-center hover:shadow-xl hover:-translate-y-2 transition duration-300  hover:shadow-orange-300"
            >
              <div className="text-red-600 flex justify-center mb-4">
                {service.icon}
              </div>

              <h3 className="text-xl font-semibold text-gray-800">
                {service.title}
              </h3>

              <p className="mt-2 text-gray-600 text-sm">
                {service.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
