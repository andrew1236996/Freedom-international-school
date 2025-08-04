import React from 'react'
import picedu3 from '../assets/images/nishaan-ahmed-6w1S7xS6AnM-unsplash.jpg'
import picedu4 from '../assets/images/andrea-buccelli-AqFetkKjCC8-unsplash.jpg'
import picedu5 from '../assets/images/nguyen-minh-kien-GY-8xjADiJU-unsplash.jpg'
import picedu6 from '../assets/images/nguyen-minh-kien-GY-8xjADiJU-unsplash.jpg'

const Priedu2 = () => {
  return (
    <>
    <div className='bg-amber-950 '>
        <div className='mx-auto lg:w-[40%]  w-[100%]'>
          <h1 className='flex justify-center text-3xl w-[100%] lg:text-4xl  py-10'>The Cornerstone of Learning</h1>
          <h4 className=' ml-auto px-10 text-balance justify-center  lg:ml-auto'>Discover why early childhood education is essential for your child's growth.</h4>
          </div>
      <div className='flex flex-col lg:flex-row mt-20 justify-center gap-4 w-[100%] px-10 items-center lg:w-full overflow-hidden'>
          <img src={picedu3} alt=""  className='w-auto lg:w-[30%] lg:h-[60%]  object-cover    transition-opacity duration-300 ease-in-out opacity-100 group-hover:opacity-70 '  />
          <img src={picedu4} alt="" className='w-auto lg:w-[30%] lg:h-[70%]   transition-opacity duration-300 ease-in-out opacity-100 group-hover:opacity-70 ' />
          <div className=''>
              <img src={picedu5} alt="" className='w-auto lg:w-auto lg:h-60 mb-4 transition-opacity duration-300 ease-in-out opacity-100 group-hover:opacity-70 '/>
              <img src={picedu6 } alt="" className='w-auto lg:w-auto lg:h-60  transition-opacity duration-300 ease-in-out opacity-100 group-hover:opacity-70 ' />
          </div>
      </div>
     </div>
    </>
  )
}

export default Priedu2