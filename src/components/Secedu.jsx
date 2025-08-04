import React from 'react'
import bannpic from '../assets/images/nguyen-minh-kien-GY-8xjADiJU-unsplash.jpg'
import bannpic1 from '../assets/images/nguyen-minh-kien-GY-8xjADiJU-unsplash.jpg'

const Secedu = () => {
  return (
  <>
   <div className='bg-amber-950'>
         <div className='mx-auto lg:w-[40%] items-center'>
         <h1 className='flex  text-balance  justify-center text-4xl w-[100%]  lg:text-3xl mb-5 text-center py-10'>Foundational Skills and Knowledge</h1>
         <h4 className='text-balance ml-10 text-center justify-center  lg:ml-auto'>Preparing for Future Academic Challenges</h4>
        </div>

        <div className='mt-15 justify-center px-15 overflow-hidden'>
                <div className=' flex flex-col mb-10  lg:flex-row'>
                    <img src={bannpic} alt="" className=' lg:w-[20%] lg:rounded-2xl transition-transform duration-300 ease-in-out transform hover:scale-105' />
                    <div className='gap-4 lg:px-20'>
                        <h2 className='mt-5 font-sans text-2xl mb-6 transition-transform duration-300 ease-in-out transform hover:scale-105'>Developing Essential Skills</h2>
                        <p className='transition-transform duration-300 ease-in-out transform hover:scale-105'>The curriculum is designed to promote essential skills such as teamwork, communication, and analytical reasoning. Through various projects and group activities, 
                            students learn to collaborate effectively and present their ideas clearly, preparing them for high school and beyond..</p>
                    </div>
               </div>
                <div className='flex flex-col mb-10 lg:flex-row '>
                    <img src={bannpic1} alt="" className=' lg:w-[20%] lg:rounded-2xl transition-transform duration-300 ease-in-out transform hover:scale-105' />
                    <div className='gap-3 lg:px-20'>
                    <h2 className='mt-5 font-sans text-3xl mb-5 transition-transform duration-300 ease-in-out transform hover:scale-105'>Engaging Learning Environments</h2>
                    <p className='transition-transform duration-300 ease-in-out transform hover:scale-105'>Classes are structured to foster an engaging learning environment where students can thrive. Interactive lessons, hands-on projects, and technology integration are pivotal in
                         keeping students motivated and interested in their studies, leading to a more enriching educational experience..</p>
                    </div>
              </div>

              <div className='flex flex-col mb-10 lg:flex-row '>
                    <img src={bannpic1} alt="" className=' lg:w-[20%] lg:rounded-2xl transition-transform duration-300 ease-in-out transform hover:scale-105' />
                    <div className='gap-3 lg:px-20'>
                    <h2 className='mt-5 font-sans text-3xl mb-5 transition-transform duration-300 ease-in-out transform hover:scale-105'>Science Exploration</h2>
                    <p className='transition-transform duration-300 ease-in-out transform hover:scale-105'>Our Science curriculum introduces students to the wonders of the natural world through hands-on experiments and inquiry-based learning. 
                        Students explore fundamental concepts in life science, physical science, and earth science,
                         fostering curiosity and critical thinking. 
                        By encouraging exploration and observation, we aim to inspire the next generation of scientists.</p>
                    </div>
              </div>
        </div>
      </div>

  </>
  )
}

export default Secedu