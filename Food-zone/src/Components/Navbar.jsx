// import { useState } from "react";
// import { Menu, X } from "lucide-react";

// export default function Navbar() {
//   const [isOpen, setIsOpen] = useState(false);






//   return (
//     <nav className="fixed top-0 left-0 w-full z-50 bg-white shadow-md">
//       <div className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between">
        
//         {/* Logo */}
//         <h1 className="text-2xl font-bold text-red-600">
//           Food<span className="text-gray-800">Zone</span>
//         </h1>

//         {/* Desktop Menu */}
//         <ul className="hidden md:flex space-x-8 text-gray-700 font-medium">
//           <li className="hover:text-red-600 cursor-pointer transition">Home</li>
//           <li className="hover:text-red-600 cursor-pointer transition">Menu</li>
//           <li className="hover:text-red-600 cursor-pointer transition">About</li>
//           <li className="hover:text-red-600 cursor-pointer transition">Contact</li>
//         </ul>

//         {/* Order Button */}
//         <button className="hidden md:block bg-red-600 text-white px-5 py-2 rounded-full hover:bg-red-700 transition">
//           Order Now
//         </button>

//         {/* Mobile Menu Button */}
//         <button
//           onClick={() => setIsOpen(!isOpen)}
//           className="md:hidden text-gray-700"
//         >
//           {isOpen ? <X size={28} /> : <Menu size={28} />}
//         </button>
//       </div>

//       {/* Mobile Menu */}
//       {isOpen && (
//         <div className="md:hidden bg-white shadow-lg">
//           <ul className="flex flex-col space-y-4 px-6 py-6 text-gray-700 font-medium">
//             <li className="hover:text-red-600 cursor-pointer">Home</li>
//             <li className="hover:text-red-600 cursor-pointer">Menu</li>
//             <li className="hover:text-red-600 cursor-pointer">About</li>
//             <li className="hover:text-red-600 cursor-pointer">Contact</li>
//             <button className="bg-red-600 text-white py-2 rounded-full">
//               Order Now
//             </button>
//           </ul>
//         </div>
//       )}
//     </nav>
//   );
// }


import { useState } from "react";
import { Menu, X } from "lucide-react";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  const navLinks = [
    { name: "Home", link: "#home" },
    { name: "About", link: "#about" },

    { name: "Menu", link: "#menu" },
    { name: "Contact", link: "#contact" },
    { name: "Booking", link: "#booking" },
  ];

  return (
    <nav className="fixed top-0 left-0 w-full z-50 bg-white shadow-md">
      <div className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between">
        
        {/* Logo */}
        <h1 className="text-2xl font-bold text-red-600">
          Food<span className="text-gray-800">Zone</span>
        </h1>

        {/* Desktop Menu */}
        <ul className="hidden md:flex space-x-8 text-gray-700 font-medium">
          {navLinks.map((item) => (
            <li key={item.name}>
              <a
                href={item.link}
                className="hover:text-red-600 transition"
              >
                {item.name}
              </a>
            </li>
          ))}
        </ul>

        {/* Mobile Button */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="md:hidden"
        >
          {isOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-white shadow-lg">
          <ul className="flex flex-col space-y-4 px-6 py-6">
            {navLinks.map((item) => (
              <li key={item.name}>
                <a
                  href={item.link}
                  onClick={() => setIsOpen(false)}
                  className="block text-gray-700 hover:text-red-600"
                >
                  {item.name}
                </a>
              </li>
            ))}
          </ul>
        </div>
      )}
    </nav>
  );
}
