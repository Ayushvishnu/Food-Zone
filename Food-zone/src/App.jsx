import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Navbar from './Components/Navbar'
import Hero from './Components/Hero'
import About from './Components/About'
import Menu from './Components/Menu'
import Specials from './Components/Specials'
import Services from './Components/Services'
import Testimonials from './Components/Testimonials'
import Contact from './Components/Contact'
import Reservation from './Components/Reservation'
import Footers from './Components/Footers'

import Comp10 from './Components/comp/Comp10'
import Comp18 from './Components/comp/Comp18'
import Component4 from './Components/comp/Component4'
import RequestItem20 from './Components/comp/RequestItem20'
import ToolBar21 from './Components/comp/ToolBar21'
import Page13 from './Components/comp/Page13'
import Page15 from './Components/comp/Page15'

function App() {
  const [count, setCount] = useState(0)

  return (

    
    <>
 <Navbar />
<Hero />
<About />
<Menu />
<Specials />
<Services />
<Testimonials />
<Contact />
<Reservation />

<Footers/>




{/* <Comp10/> */}
{/* <Comp18/> */}
{/* <Component4/>
<RequestItem20/>
<ToolBar21/> */}



{/* <Page15/> */}

{/* <Page13/> */}








    </>
  )
}

export default App
