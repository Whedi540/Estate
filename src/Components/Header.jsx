import React from 'react'
import Navbar from './Navbar'
import { motion } from "motion/react"
const Header = () => {
  return (
    <div className='min-h-screen overflow-hidden w-full items-center bg-center bg-cover mb-4 flex' style={{backgroundImage:"url('/header_img.png')"}} id='Header'>
       <Navbar/>
      <motion.div 
      initial={{opacity:0,y:100}}
      transition={{duration:1.5}}
      whileInView={{opacity:1,y:0}}
      viewport={{once:true}}
      className='container text-center mx-auto text-white px-6 md:px-20 lg:px-32 py-4'>
         <h2 className='text-5xl sm:text-6xl md:text-[82px] inline-block pt-20 max-w-3xl font-semibold'>Explore home that fit your dreams</h2>
         <div className='mt-16 space-x-6 '>
            <a href="#Project" className='border border-white py-3 px-8 rounded'>Projects</a>
            <a href="#Contact" className=' bg-blue-500 py-3 px-8'>Contact us</a>
         </div>
      </motion.div>
    </div>
  )
}
export default Header