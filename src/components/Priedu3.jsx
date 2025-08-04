import React from 'react'
import picedu3 from '../assets/images/patricia-prudente-qESmLLXAmWs-unsplash.jpg'
import picedu4 from '../assets/images/makers-muse-aQ1jkVjeiLs-unsplash.jpg'
import picedu5 from '../assets/images/gabe-pierce-zLW0l1NyrFQ-unsplash.jpg'

const Priedu3 = () => {
  return (
    <div>
      <div className=' bg-amber-950'>
                       <div className='mx-auto lg:w-[40%]  items-center'>
               <h1 className='flex justify-center text-4xl w-[100%] px-10 lg:text-4xl mb-5 text-center py-10'>What Parents Say</h1>
               <h4 className='  text-center justify-center  '>Read testimonials from families who have experienced our programs firsthand.</h4>
              </div>
                    <div className='mt-10 flex flex-col text-center w-[100%] px-10 items-center lg:flex-row justify-center lg:w-full gap-3 overflow-hidden'>
                        <div className='relative group  mt-5'>
                        <img src={picedu3} alt="" className='w-auto lg:w-auto  lg:h-80 lg:rounded-2xl transition-opacity duration-300 ease-in-out opacity-100 group-hover:opacity-70' />
                        <h1 className='mt-5 font-sans text-xl'>Transformative Experience </h1>
                        <h3 className='text-white mt-2'>october 29 2024</h3>
                        <p className='text-sm mt-2'>Our son has flourished in this program. 
                          The supportive environment has helped him come out of his shell and develop friendships.
                           We are thrilled with his progress!</p>
                        </div>
                        <div className='relative group mt-5 text-xl'>
                        <img src={picedu4} alt="" className='w-auto lg:w-auto lg:h-80  lg:rounded-2xl  transition-opacity duration-300 ease-in-out opacity-100 group-hover:opacity-70  '/>
                        <h1 className='mt-5 font-sans'>Nurturing Educators </h1>
                        <h3 className='text-white mt-2'>december 29 2024</h3>
                        <p className='text-sm mt-2'>The educators truly care about the children's well-being.
                           They provide personalized attention and create a warm atmosphere that encourages learning and exploration.</p>
                        </div>
                        <div className='relative group mt-5 text-xl'>
                        <img src={picedu5} alt="" className='w-auto lg:w-auto lg:h-80 lg:rounded-2xl transition-opacity duration-300 ease-in-out opacity-100 group-hover:opacity-70  ' />
                        <h1 className='mt-5 font-sans' >A Strong Foundation </h1>
                        <h3 className='text-white mt-2'>november 29 2024</h3>
                        <p className='text-sm mt-2'>We have seen remarkable improvements in our daughter's social skills and confidence. 
                          This program has laid a strong foundation for her future education.</p>
                        </div>
                    </div>
                    
                </div> 
    </div>
  )
}

export default Priedu3
