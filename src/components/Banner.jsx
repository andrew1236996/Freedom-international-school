import React from 'react'

const Banner = () => {
  return (
  <>
   <div id='background' className='w-[100%] relative overflow-hidden' >
    <div className=' top-[30%] left-[10%] lg:left-[30%] absolute'>
        <h1 className='flex justify-center lg:text-xl mb-5 transition-transform duration-300 ease-in-out transform hover:scale-105' >Empowering young minds to build a strong foundation for lifelong learning.</h1>
        <h3 className=' flex justify-center mr-[9%] lg:text-xl mb-4transition-transform duration-300 ease-in-out transform hover:scale-105'>Unlocking Potential: Early Childhood Education</h3>
        <a href="/Admission5" className=' mt-10 flex justify-center w-[30%] ml-[30%]  bg-transparent border text-white rounded-lg shadow hover:bg-pink-500 transition'>Contact us</a>
    </div>
   </div>
  </>
  )
}

export default Banner