import React, { useEffect, useState } from 'react';
import { assets, projectsData } from '../assets/assets';
import { motion } from "framer-motion"

const Projects = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [cardsToShow, setCardsToShow] = useState(1);

  const nextProject = () => {
    setCurrentIndex((prevIndex) => (prevIndex + 1) % projectsData.length);
  };

  const previousProject = () => {
    setCurrentIndex((prevIndex) =>
      prevIndex === 0 ? projectsData.length - 1 : prevIndex - 1
    );
  };

  useEffect(() => {
    const updateCardShow = () => {
      if (window.innerWidth >= 1024) {
        setCardsToShow(projectsData.length); // show all
      } else {
        setCardsToShow(1); // show one
      }
    };

    updateCardShow();
    window.addEventListener('resize', updateCardShow);
    return () => window.removeEventListener('resize', updateCardShow);
  }, []);

  return (
    <motion.div
     initial={{opacity:0,x:-200}}
      transition={{duration:1}}
      whileInView={{opacity:1,x:0}}
      viewport={{once:true,amount: 0.3 }}
    className='mx-auto py-4 pt-20 px-6 md:px-20 lg:px-32 overflow-hidden w-full my-20' id='Project'>
      <h1 className='text-2xl sm:text-4xl text-center font-bold mb-2'>
        Projects{' '}
        <span className='underline underline-offset-4 font-light under'>
          Completed
        </span>
      </h1>
      <p className='text-gray-500 text-center mb-8 max-w-80 mx-auto'>
        Crafting Spaces, Building Legacies - Explore our portfolio
      </p>

      <div className='flex justify-end items-center mb-8'>
        <button
          onClick={previousProject}
          className='bg-gray-300 p-2 cursor-pointer rounded mr-2'
          aria-label='Previous Project'
        >
          <img src={assets.left_arrow} alt='Previous' />
        </button>
        <button
          onClick={nextProject}
          className='bg-gray-300 p-2 cursor-pointer rounded'
          aria-label='Next Project'
        >
          <img src={assets.right_arrow} alt='Next' />
        </button>
      </div>

      <div className='overflow-hidden'>
        <div
          className='flex gap-8 transition-transform duration-500 ease-in-out'
          style={{
            transform: `translateX(-${(currentIndex * 100) / cardsToShow}%)`,
          }}
        >
          {projectsData.map((projects, index) => (
            <div key={index} className='relative flex-shrink-0 w-full sm:w-1/4'>
              <img
                src={projects.image}
                alt={projects.title}
                className='w-full h-auto mb-14'
              />
              <div className='absolute left-0 right-0 bottom-5 flex justify-center'>
                <div className='inline-block bg-white w-3/4 px-4 py-2 shadow-md'>
                  <h2 className='text-xl font-semibold text-gray-800'>
                    {projects.title}
                  </h2>
                  <p className='text-gray-500 text-sm'>
                    {projects.price} <span>|</span> {projects.location}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </motion.div>
  );
};

export default Projects;
