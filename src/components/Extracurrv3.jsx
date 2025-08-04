import React from 'react'
import banpic2 from '../assets/images/patricia-prudente-qESmLLXAmWs-unsplash.jpg'
import banpic3 from '../assets/images/makers-muse-aQ1jkVjeiLs-unsplash.jpg'
import banpic4 from '../assets/images/gabe-pierce-zLW0l1NyrFQ-unsplash.jpg'



const Extracurrv3 = () => {
  return (
    <div>
      <div className='overflow-hidden'>
        <div className='mx-auto lg:w-[40%] mt-20 items-center'>
         <h1 className='flex justify-center text-4xl w-[100%] px-10 lg:text-4xl mb-5 text-center'>What Parents Say</h1>
         <h4 className='  text-center justify-center  '>Read testimonials from families who have experienced our programs firsthand.</h4>
        </div>
              <div className='mt-10 flex flex-col mb-30 text-center w-[100%] px-10 items-center lg:flex-row justify-center lg:w-full gap-3 overflow-hidden'>
                  <div className='relative group  mt-5'>
                  <img src={banpic2} alt="" className='w-auto lg:w-auto  lg:h-80 lg:rounded-2xl transition-opacity duration-300 ease-in-out opacity-100 group-hover:opacity-70' />
                  <h1 className='mt-5 font-sans text-xl'>Empowering Experience</h1>
                  <h3 className='text-white mt-2'>october 29 2024</h3>
                  <p className='text-sm mt-2'>Participating in the Debate Club has significantly improved my confidence and public speaking abilities. 
                    I enjoy expressing my opinions and learning from my peers. It’s a great platform to engage with current </p>
                  </div>
                  <div className='relative group mt-5 text-xl'>
                  <img src={banpic3} alt="" className='w-auto lg:w-auto lg:h-80  lg:rounded-2xl  transition-opacity duration-300 ease-in-out opacity-100 group-hover:opacity-70  '/>
                  <h1 className='mt-5 font-sans'>Creative Growth </h1>
                  <h3 className='text-white mt-2'>december 29 2024</h3>
                  <p className='text-sm mt-2'>Being part of the Visual Arts program has allowed me to explore my creativity like never before. 
                    The supportive environment and guidance from our instructors have truly nurtured my artistic skills.</p>
                  </div>
                  <div className='relative group mt-5 text-xl'>
                  <img src={banpic4} alt="" className='w-auto lg:w-auto lg:h-80 lg:rounded-2xl transition-opacity duration-300 ease-in-out opacity-100 group-hover:opacity-70  ' />
                  <h1 className='mt-5 font-sans' >Building Friendships</h1>
                  <h3 className='text-white mt-2'>november 29 2024</h3>
                  <p className='text-sm mt-2'>Joining the Environmental Club has not only taught me about sustainability but also helped me make lasting friendships. 
                    Working together on projects has made a significant impact on my life and the community.</p>
                  </div>
              </div>
              
          </div> 
    </div>
  )
}

export default  Extracurrv3
