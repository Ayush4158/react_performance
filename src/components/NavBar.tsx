import React, { memo, useState } from 'react'
import { Link } from 'react-router-dom'
import { RiMenuAddLine } from "react-icons/ri";
import { RxCross1 } from "react-icons/rx";

const NavBar = () => {
  const [ menu, setMenu ] = useState(false)

  return (
    <div className='flex items-center justify-center'>

    <div className='py-4 mt-2 px-8 fixed top-0 w-[80%] shadow rounded-lg flex items-center justify-between '>

      <div className='p-1 rounded-lg shadow-md shadow-blue-500/60'>
        LOGO
      </div>

      <div className={`max-sm:fixed max-sm:top-0 max-sm:right-0 max-sm:text-white max-sm:pt-20 max-sm:bg-black/85 max-sm:h-screen transition-all flex max-sm:flex-col gap-5 text-lg relative ${menu ? 'max-sm:w-[60%]  max-sm:pl-8 ' :'max-sm:w-0 max-sm:pl-0' }`}>
        <div className='flex absolute right-10 top-10 sm:hidden'>
          <RxCross1 onClick={() => setMenu(false)} size={25}/>
        </div>
        <Link to={'/'}>Home</Link>
        <Link to={'/about'}>About</Link>
        <Link to={'/list'}>List</Link>
      </div>

      <div className='flex items-center'>
        <button className=' sm:block hidden border-2 border-blue-800 px-4 py-1 rounded-full bg-blue-500 text-white'>
          Contact Us
        </button>
        <button className='sm:hidden' onClick={() => setMenu(true)}>
          <RiMenuAddLine size={25} />
        </button>
      </div>
    </div>
    </div>
  )
}

export default memo(NavBar)
