import React from 'react'
import { Link } from "react-router";

import CategoryItem18 from "./CategoryItem18"
import ToolBar21 from './ToolBar21'
import Component4 from './Component4';
const Page13 = () => {
  return (
    <div className='flex items-center justify-center flex-col w-full '>
     {/* header */}
      <div className='w-full'>
          <Component4 title="ALL CATEGORY"
                       showSearch={true}
                       showFilter={true}
                       theme='black'/>
      </div>
      {/* body */}
      <div className=' grid grid-cols-3 md:grid-cols-6  px-3 lg:px-20 md:gap-2 gap-5 lg:gap-9 md:flex justify-center'> 
          
             <div className=''>
          <CategoryItem18  image="/src/assets/icons/Bouquet Delivery.jpg"
            tittle="Bouquet Delivery" />
           </div>

             <div className=''>
          <CategoryItem18  image="src/assets/icons/pcake.png"
            tittle="Cake Delivery" />
           </div>
{/* 
           <div>
            <Link to="/cake-delivery">
              <CategoryItem18
               image="/src/assets/icons/pcake.png"
                tittle="Cake Delivery"
                   />
            </Link>
            
           </div> */}






             <CategoryItem18 
            image="src/assets/icons/Driver.png"
            tittle="Drivers"
           />
             <div className=''>
          <CategoryItem18 image="src/assets/icons/pac.png"
            tittle="Packers & movers" />
           </div>
            <div className=''>
          <CategoryItem18  image="src/assets/icons/Pickup & delivery.png"
            tittle="Pickup & elivery" />
           </div>
           
           
       </div>
       {/* footer */}
        <div>
        <ToolBar21/>
        </div>
    </div>
  )
}

export default Page13






// import { Link } from "react-router-dom";
// import CategoryItem18 from "./CategoryItem18";
// import ToolBar21 from "./ToolBar21";
// import Component4 from "./Component4";

// const Page13 = () => {
//   return (
//     <div className="flex flex-col w-full">

//       {/* Header */}
//       <Component4
//         title="ALL CATEGORY"
//         showSearch={true}
//         showFilter={true}
//         theme="black"
//       />

//       {/* Body */}
//       <div className="grid grid-cols-3 md:grid-cols-6 gap-5 px-3 lg:px-20">

//         <CategoryItem18
//           image="/src/assets/icons/Bouquet Delivery.jpg"
//           tittle="Bouquet Delivery"
//         />

//         {/* Cake Delivery → Navigate */}
//         <Link to="/cake-delivery">
//           <CategoryItem18
//             image="/src/assets/icons/pcake.png"
//             tittle="Cake Delivery"
//           />
//         </Link>

//         <CategoryItem18
//           image="/src/assets/icons/Driver.png"
//           tittle="Drivers"
//         />

//         <CategoryItem18
//           image="/src/assets/icons/pac.png"
//           tittle="Packers & Movers"
//         />

//         <CategoryItem18
//           image="/src/assets/icons/Pickup & delivery.png"
//           tittle="Pickup & Delivery"
//         />

//       </div>

//       {/* Footer */}
//       <ToolBar21 />
//     </div>
//   );
// };

// export default Page13;



