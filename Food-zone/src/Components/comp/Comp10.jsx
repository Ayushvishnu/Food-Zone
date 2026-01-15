// import { useState } from "react";
// import { Search, SlidersHorizontal } from "lucide-react";

// function Comp10() {
//   const [active, setActive] = useState("nearby");
//   const [selected, setSelected] = useState(null);
//  const options = ["Near By", "10 KM", "All"];
//   return (
//     <div className="w-full  rounded-xl mx-auto my-4 p-4  bg-gray-200 shadow">

//       {/* Search Bar */}
//       <div className="flex items-center gap-2 bg-stone-400 rounded-xl px-3 py-2">
//         <Search size={18} className="text-gray-500" />
//         <input
//           type="text"
//           placeholder="Search for..."
//           className="flex-1 bg-transparent outline-none text-sm text-gray-700"
//         />
//         <button className="p-2 bg-white rounded-lg shadow">
//           <SlidersHorizontal size={16} className="text-gray-500" />
//         </button>
//       </div>

//       {/* Filters */}
//     <div className="mt-4 w-full flex justify-center">
//   <div className="w-full sm:w-3/4 md:w-full lg:w-full bg-gray-100 rounded-full p-1 flex gap-1">
    
//     {options.map((option) => (
//       <button
//         key={option}
//         onClick={() => setSelected(option)}
//         className={`flex-1 py-2 rounded-full text-sm sm:text-base transition-all duration-300 ${
//           selected === option
//             ? "bg-gray-900 text-white"
//             : "bg-white text-gray-700"
//         }`}
//       >
//         {option}
//       </button>
//     ))}

//   </div>
// </div>

//     </div>
//   );
// }

// export default Comp10;





import { useState } from "react";
import { Search, SlidersHorizontal, MapPin } from "lucide-react";

function Comp10() {
  const [query, setQuery] = useState("");
  const [selected, setSelected] = useState(null);

  const options = ["Near By", "10 KM", "All"];

  // Sample locations (replace with your data)
  const locations = [
    "Chennai",
    "Bangalore",
    "Hyderabad",
    "Mumbai",
    "Delhi",
    "Coimbatore",
    "Madurai",
    "Trichy",
    "Kozhikode",
    "Kannur",
    "Kochi",
    "Trivandrum",
    "Kollam",
    "Kakkodi",
    "Moottoli",
    "Pallipoyil",
    "Ambalathukulanghara",
    "Palath",
    "Oottukulam"
  ];

  const filteredLocations = locations.filter((loc) =>
    loc.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <div className="w-full rounded-xl mx-auto my-4 p-4 bg-gray-200 shadow relative">

      {/* Search Bar */}
      <div className="flex items-center gap-2 bg-stone-400 rounded-xl px-3 py-2">
        <Search size={18} className="text-gray-500" />
        <input
          type="text"
          placeholder="Enter location..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          className="flex-1 bg-transparent outline-none text-sm text-gray-700"
        />
        <button className="p-2 bg-white rounded-lg shadow">
          <SlidersHorizontal size={16} className="text-gray-500" />
        </button>
      </div>

      {/* Location Suggestions */}
      {query && filteredLocations.length > 0 && (
        <div className="absolute z-10 w-[95%] mt-2 bg-white rounded-xl shadow-lg">
          {filteredLocations.map((loc) => (
            <div
              key={loc}
              onClick={() => {
                setQuery(loc);
              }}
              className="flex items-center gap-2 px-4 py-2 cursor-pointer hover:bg-gray-100 text-sm"
            >
              <MapPin size={16} className="text-gray-500" />
              {loc}
            </div>
          ))}
        </div>
      )}

      {/* Filters */}
      <div className="mt-4 w-full flex justify-center">
        <div className="w-full bg-gray-100 rounded-full p-1 flex gap-1">
          {options.map((option) => (
            <button
              key={option}
              onClick={() => setSelected(option)}
              className={`flex-1 py-2 rounded-full text-sm transition-all ${
                selected === option
                  ? "bg-gray-900 text-white"
                  : "bg-white text-gray-700"
              }`}
            >
              {option}
            </button>
          ))}
        </div>
      </div>

    </div>
  );
}

export default Comp10;





