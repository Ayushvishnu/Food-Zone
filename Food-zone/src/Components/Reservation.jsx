import { useState } from "react";
import { Calendar, Clock, Users } from "lucide-react";

export default function Reservation() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    date: "",
    time: "",
    guests: 1,
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Table booked successfully!");
    setFormData({
      name: "",
      email: "",
      phone: "",
      date: "",
      time: "",
      guests: 1,
    });
  };

  return (
    <section id="booking" className="py-16 bg-gray-50">
      <div className="max-w-4xl mx-auto px-4">

        {/* Section Title */}
        <h2 className="text-4xl font-bold text-center text-gray-800">
          Book a <span className="text-red-600">Table</span>
        </h2>

        <form
          onSubmit={handleSubmit}
          className="bg-white mt-12 p-8 rounded-2xl shadow-md"
        >
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            
            {/* Name */}
            <div>
              <label className="block text-gray-600 mb-1">
                Name
              </label>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                required
                className="w-full border rounded-lg px-4 py-2 focus:ring-2 focus:ring-red-500 outline-none"
              />
            </div>

            {/* Email */}
            <div>
              <label className="block text-gray-600 mb-1">
                Email
              </label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                required
                className="w-full border rounded-lg px-4 py-2 focus:ring-2 focus:ring-red-500 outline-none"
              />
            </div>

            {/* Phone */}
            <div>
              <label className="block text-gray-600 mb-1">
                Phone
              </label>
              <input
                type="tel"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                required
                className="w-full border rounded-lg px-4 py-2 focus:ring-2 focus:ring-red-500 outline-none"
              />
            </div>

            {/* Guests */}
            <div>
              <label className="block text-gray-600 mb-1">
                Number of Guests
              </label>
              <div className="relative">
                <Users className="absolute left-3 top-2.5 text-gray-400" />
                <select
                  name="guests"
                  value={formData.guests}
                  onChange={handleChange}
                  className="w-full border rounded-lg pl-10 px-4 py-2 focus:ring-2 focus:ring-red-500 outline-none"
                >
                  {[1,2,3,4,5,6,7,8].map((g) => (
                    <option key={g} value={g}>{g}</option>
                  ))}
                </select>
              </div>
            </div>

            {/* Date */}
            <div>
              <label className="block text-gray-600 mb-1">
                Date
              </label>
              <div className="relative">
                <Calendar className="absolute left-3 top-2.5 text-gray-400" />
                <input
                  type="date"
                  name="date"
                  value={formData.date}
                  onChange={handleChange}
                  required
                  className="w-full border rounded-lg pl-10 px-4 py-2 focus:ring-2 focus:ring-red-500 outline-none"
                />
              </div>
            </div>

            {/* Time */}
            <div>
              <label className="block text-gray-600 mb-1">
                Time
              </label>
              <div className="relative">
                <Clock className="absolute left-3 top-2.5 text-gray-400" />
                <input
                  type="time"
                  name="time"
                  value={formData.time}
                  onChange={handleChange}
                  required
                  className="w-full border rounded-lg pl-10 px-4 py-2 focus:ring-2 focus:ring-red-500 outline-none"
                />
              </div>
            </div>
          </div>

          <button className="w-full mt-8 bg-red-600 text-white py-3 rounded-full hover:bg-red-700 transition">
            Book Table
          </button>
        </form>
      </div>
    </section>
  );
}
