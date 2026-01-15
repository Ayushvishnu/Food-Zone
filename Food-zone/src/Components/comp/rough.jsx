//                                                  COMP4

// import React from "react";
// import {
//   ArrowLeft,
//   CircleChevronLeft,
//   Search,
//   Phone,
//   SlidersHorizontal,
//   MoreVertical,
//    Bell,
// } from "lucide-react"


// function Component4({
//   title,
//   showBack = true,
//   showSearch = false,
//   showPhone = false,
//   showFilter = false,
//   showMenu = false,
//   showclear=false,
//   shownotification=false,
//   showprofil=false,
 
//   theme = "white", //"black" or "white"
// }) {
//   const isDark = theme === "black";
//   const bgColor = isDark ? "bg-[#1C1B1F]" : "bg-white";
//   const textColor = isDark ? "text-white" : "text-[#1C1B1F]";
//   const hoverColor = isDark ? "hover:bg-gray-800" : "hover:bg-gray-100";


//   const BackIcon = isDark ? CircleChevronLeft : ArrowLeft;

//   return (
   
//     <header
//       className={`flex items-center justify-between px-4 py-4 ${bgColor} ${textColor} transition-all`}
//     >
//       {/* Left Section */}
//       <div className="flex items-center gap-2">
//         {showBack && (
//           <button className={`p-1 rounded-full ${hoverColor}`}>
//             <BackIcon size={24} />
//           </button>
//         )}
//         <h1 className="text-lg font-semibold uppercase">{title}</h1>
//       </div>

//       {/* Right Section */}
//       <div className="flex items-center gap-3">
//         {showPhone && (
//           <button className={`p-1 rounded-full ${hoverColor}`}>
//             <Phone size={22} />
//           </button>
//         )}
//         {showFilter && (
//           <button className={ `p-1 rounded-full ${hoverColor}`}>
//           <SlidersHorizontal size={22} />
//           </button>
//         )}
//         {showSearch && (
//           <button className={`p-1 rounded-full ${hoverColor}`}>
//             <Search size={22} />
//           </button>
//         )}
//         {showMenu && (
//           <button className={`p-1 rounded-full ${hoverColor}`}>
//             <MoreVertical size={22} />
//           </button>
//         )}
//         {showclear && (
//           <button className={`p-1 text-black rounded-full ${hoverColor}`}>
//               clear
//           </button>
          
//         )
//         }
        
//           {shownotification && (
//           <button className={`p-1 text-white rounded-full ${hoverColor}`}>
//               <Bell size={22} />
//           </button>
          
//         )

//         }
        
//          {showprofil && (
//           <button className={`p-1  bg-white rounded-full ${hoverColor}`}>
//               <div className=" rounded-full px-1">
//                 <img className="w-3 h-5" src="/image8.png" alt="" />
//               </div>
//           </button>
          
//         )
//         }
       
//       </div>
//     </header>
   
//   );
// }

// export default Component4;









//                    TOOL BAR 21



// import React from "react";
// import { LayoutGrid, Bookmark, History, NotebookPen, Plus, HelpCircle } from "lucide-react";

// export default function BottomNavBar() {
//   return (
//     <div className="fixed bottom-5 left-1/2 -translate-x-1/2 w-[92%] max-w-[420px] bg-[#6C625C] rounded-full px-6 py-3 shadow-2xl flex items-center justify-between">
//       <button className="text-white"><LayoutGrid size={22} /></button>
//       <button className="text-white"><Bookmark size={22} /></button>
//       <button className="text-white"><History size={22} /></button>
//       <button className="text-white"><NotebookPen size={22} /></button>
//       <button className="text-white"><Plus size={26} /></button>
//       <button className="text-white"><HelpCircle size={22} /></button>
//     </div>
//   );
// }







//                      Comp10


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






//                       RequestItem20                                  


// import React from 'react'
// import { Star,BookmarkMinus } from "lucide-react";
// import { FaStar } from "react-icons/fa";

// const RequestItem20 = () => {
 
//    return (
//    <div className='flex items-center justify-center mt-10 px-2'>
//     <div className="md:max-w-[70%] w-full bg-white rounded-2xl shadow-lg overflow-hidden flex">
      
//       {/* Left black image section */}
//       <div className="w-[35%] bg-black" />

//       {/* Right content */}
//       <div className="w-[65%] p-4 py-3 flex flex-col justify-between">
        
//         {/* Top row */}
//         <div className="flex  items-start justify-between">
//           <span className="text-orange-500 font-medium text-sm">
//             3 km away
//           </span>

//           <div className="flex flex-col items-center  gap-0">
//             <div className="w-7 h-7 items-center justify-center text-whi font-bold">
//               <BookmarkMinus size={40} className=' text-white fill-[#167F71] ' />
//             </div>
//             <span className="text-sm text-gray-700">Booked Ones</span>
//           </div>
//         </div>

//         {/* Name */}
//         <h2 className="text-xl font-semibold text-gray-900 mt-2">
//           Thomas
//         </h2>

//         {/* Price */}
//         <p className="text-2xl font-bold text-gray-900 mt-1">
//           ₹280 - 300
//         </p>

//         {/* Rating */}
//         <div className="flex items-center gap-3 mt-3 text-gray-700">
//           <div className="flex items-center gap-1">
//             <Star className="w-5 h-5 text-yellow-400 fill-yellow-400" />
//             <span className="font-medium">4.2</span>
//           </div>

//           <span className="text-gray-400">|</span>

//           <span className="font-medium">78 reviews</span>
//         </div>
//       </div>
//     </div>
//     </div>
//   );
// };

// export default RequestItem20


