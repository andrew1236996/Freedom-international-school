import React from 'react'
import bannpic from '../assets/images/nguyen-minh-kien-GY-8xjADiJU-unsplash.jpg'
import bannpic1 from '../assets/images/nguyen-minh-kien-GY-8xjADiJU-unsplash.jpg'

const Banner3 = () => {
  return (
    <>
      <div>
         <div className='mx-auto lg:w-[40%] mt-20 items-center'>
         <h1 className='flex justify-center text-4xl w-[100%] px-10 lg:text-4xl mb-5 text-center'>Curriculum Highlights</h1>
         <h4 className='text-balance ml-10 text-center justify-center  lg:ml-auto'>Explore our comprehensive curriculum tailored for young learners.</h4>
        </div>

        <div className='mt-15 justify-center px-15 overflow-hidden'>
                <div className=' flex flex-col mb-10  lg:flex-row'>
                    <img src={bannpic} alt="" className=' lg:w-[40%] lg:rounded-2xl transition-transform duration-300 ease-in-out transform hover:scale-105' />
                    <div className='gap-4 lg:px-20'>
                        <h2 className='mt-5 font-sans text-2xl mb-6 transition-transform duration-300 ease-in-out transform hover:scale-105'>Language and Communication</h2>
                        <p className='transition-transform duration-300 ease-in-out transform hover:scale-105'>Language development is a key focus in our programs. We incorporate storytelling,
                            songs, and interactive activities to promote vocabulary acquisition and communication skills.
                            This helps children express themselves clearly and build a strong foundation for literacy.</p>
                    </div>
               </div>


                <div className='flex flex-col mb-10 lg:flex-row '>
                    <img src={bannpic1} alt="" className=' lg:w-[40%] lg:rounded-2xl transition-transform duration-300 ease-in-out transform hover:scale-105' />
                    <div className='gap-3 lg:px-20'>
                    <h2 className='mt-5 font-sans text-3xl mb-5 transition-transform duration-300 ease-in-out transform hover:scale-105'>Physical Development</h2>
                    <p className='transition-transform duration-300 ease-in-out transform hover:scale-105'>Physical development is nurtured through 
                        a variety of activities that promote motor skills. From fine motor tasks like drawing to gross motor activities like running and jumping, 
                        our curriculum ensures that children develop coordination and health-conscious habits early on.</p>
                    </div>
              </div>
        </div>
      </div>
    </>
  )
}

export default Banner3
