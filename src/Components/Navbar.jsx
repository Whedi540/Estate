import React, { useState } from 'react'
import { assets } from '../assets/assets'
const Navbar = () => {
  const[mobilemenu,setMobilemenu]=useState(false);
  return (
    <div className='absolute top-0 left-0 w-full z-10'>
        <div className='flex mx-auto items-center justify-between py-4 px-6 md:px-20 lg:px-32 bg-transparent '>
            <img src={assets.logo} alt="" />
            <ul className='hidden md:flex gap-7 text-white'>
                <a className='hover:text-gray-400 cursor-pointer' href="#Header">Home</a>
                <a className='hover:text-gray-400 cursor-pointer' href="#About">About us</a>
                <a className='hover:text-gray-400 cursor-pointer' href="#Project">Projects</a>
                <a className='hover:text-gray-400 cursor-pointer' href="#Testmionals">Testimonails</a>
            </ul>
            <button className='hidden md:block bg-white rounded-full px-8 py-2 cursor-pointer'>Sign in</button>
            <div onClick={()=>setMobilemenu(true)} className='md:hidden justify-end w-7'>
              <img src={assets.menu_icon} alt="" />
            </div>
        </div>
        {/* ----------------Mobile view------------------------ */}
        <div className={`md:hidden overflow-hidden ${mobilemenu?'fixed w-full':'hidden'} top-0 right-0 bottom-0 bg-white`}>
          <div onClick={()=>setMobilemenu(false)} className='flex justify-end p-6 cursor-pointer'>
            <img className='w-6' src={assets.cross_icon} alt="" />
          </div>
          <ul className='flex flex-col gap-2 items-center mt-5 px-5 text-lg font-medium'>
                <a onClick={()=>setMobilemenu(false)} className='px-4 py-2 rounded-full inline-block cursor-pointer' href="#Header">Home</a>
                <a onClick={()=>setMobilemenu(false)} className='px-4 py-2 rounded-full inline-block cursor-pointer' href="#About">About us</a>
                <a onClick={()=>setMobilemenu(false)} className='px-4 py-2 rounded-full inline-block cursor-pointer' href="#Project">Projects</a>
                <a onClick={()=>setMobilemenu(false)} className='px-4 py-2 rounded-full inline-block cursor-pointer' href="#Testmionals">Testimonails</a>
          </ul>
        </div>
    </div>
  )
}

export default Navbar