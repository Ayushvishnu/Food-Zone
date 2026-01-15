import { Mail, Phone, MapPin } from "lucide-react";
import { useState } from "react";

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Message sent successfully!");
    setFormData({ name: "", email: "", message: "" });
  };

  return (
    <section id="contact" className="py-16 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4">

        {/* Section Title */}
        <h2 className="text-4xl font-bold text-center text-gray-800">
          Contact <span className="text-red-600">Us</span>
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mt-12">
          
          {/* Contact Info */}
          <div>
            <h3 className="text-2xl font-semibold text-gray-800">
              Get in Touch
            </h3>
            <p className="text-gray-600 mt-4">
              Have questions or want to make a reservation? Reach out to us anytime.
            </p>

            <div className="mt-6 space-y-4">
              <div className="flex items-center gap-4">
                <MapPin className="text-red-600" />
                <span className="text-gray-700">
                  123 Food Street, Mumbai, India
                </span>
              </div>

              <div className="flex items-center gap-4">
                <Phone className="text-red-600" />
                <span className="text-gray-700">
                  +91 98765 43210
                </span>
              </div>

              <div className="flex items-center gap-4">
                <Mail className="text-red-600" />
                <span className="text-gray-700">
                  contact@foodzone.com
                </span>
              </div>
            </div>

            {/* Google Map */}
            <iframe
              title="map"
              className="w-full h-64 mt-6 rounded-xl"
              src="https://maps.google.com/maps?q=mumbai&t=&z=13&ie=UTF8&iwloc=&output=embed"
            ></iframe>
          </div>

          {/* Contact Form */}
          <form
            onSubmit={handleSubmit}
            className="bg-white p-8 rounded-2xl shadow-md"
          >
            <h3 className="text-2xl font-semibold text-gray-800 mb-6">
              Send Message
            </h3>

            <div className="mb-4">
              <label className="block text-gray-600 mb-1">
                Name
              </label>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                required
                className="w-full border rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-red-500"
              />
            </div>

            <div className="mb-4">
              <label className="block text-gray-600 mb-1">
                Email
              </label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                required
                className="w-full border rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-red-500"
              />
            </div>

            <div className="mb-6">
              <label className="block text-gray-600 mb-1">
                Message
              </label>
              <textarea
                name="message"
                rows="4"
                value={formData.message}
                onChange={handleChange}
                required
                className="w-full border rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-red-500"
              ></textarea>
            </div>

            <button className="w-full bg-red-600 text-white py-3 rounded-full hover:bg-red-700 transition">
              Send Message
            </button>
          </form>

        </div>
      </div>
    </section>
  );
}
