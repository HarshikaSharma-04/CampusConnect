import { useState } from 'react';
import Input from './Input';
import {Link} from "react-router-dom";

function App() {
const navItem =
  "text-xl relative cursor-pointer after:content-[''] after:absolute after:left-0 after:-bottom-1 after:h-[2px] after:w-0 after:bg-gradient-to-r after:from-amber-800 after:to-yellow-500 after:transition-all after:duration-300 hover:after:w-full";


  
  return (
    <>
       <div>
        <div className='flex items-center justify-between'>
            <div className="text-2xl text-amber-300 p-4 cursor-pointer">CampusConnect</div>
            <div className="flex gap-8 items-center justify-center px-4 py-2">
              {/* <Input/> */}
                <div className='flex '>
                    <ul className='text-decoration-none flex items-center justify-center gap-8 '>
                    <li className={navItem}><Link to="/home">Home</Link></li>
                    <li className={navItem}><Link to='/events'>Events</Link></li>
                    <li className={navItem}><Link to="/about">About</Link></li> 
                    <li className={navItem}><Link to="/contact">Contact</Link></li>
                </ul>
                </div>
                <Link to='/login' className="cursor-pointer bg-black text-white text-xl px-3 py-1 flex justify-center items-center rounded-lg transition-all duration-300 hover:shadow-xl hover:-translate-y-1"><a>Login</a>
                </Link>
            </div>

        </div>
       </div>
    </>
  )
}

export default App
