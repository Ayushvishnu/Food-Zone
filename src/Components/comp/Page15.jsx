import React from 'react'
import Component4 from './Component4'
import ToolBar21 from './ToolBar21'
import Comp10 from './Comp10'
import RequestItem20 from './RequestItem20'


const Page15 = () => {
  return (
    <div>
    {/*header  */}
      <div>
          <Component4 theme='black'
          title="CAKE DELIVERY"
          showFilter="true"
          showSearch={true}/>
      </div>
    {/* filter and location */}
      <div>
          <Comp10/>
      </div>
    {/* body */}
       <div>
            <div>
                <RequestItem20/>
            </div>
            
       </div>
    {/* footer */}
       <div>
         <ToolBar21/>
       </div>
    </div>
  )
}

export default Page15




// import Component4 from "./Component4";
// import ToolBar21 from "./ToolBar21";
// import Comp10 from "./Comp10";
// import RequestItem20 from "./RequestItem20";

// const Page15 = () => {
//   return (
//     <div>

//       {/* Header */}
//       <Component4
//         title="CAKE DELIVERY"
//         theme="black"
//         showSearch={true}
//         showFilter={true}
//       />

//       {/* Filter */}
//       <Comp10 />

//       {/* Body */}
//       <RequestItem20 />

//       {/* Footer */}
//       <ToolBar21 />

//     </div>
//   );
// };

// export default Page15;





