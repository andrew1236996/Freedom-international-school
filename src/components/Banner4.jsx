import React from 'react'
import banpic3 from '../assets/images/remi-chow-ugGZ5331_NI-unsplash.jpg'
import banpic4 from '../assets/images/gabe-pierce-zLW0l1NyrFQ-unsplash.jpg'
import banpic5 from '../assets/images/jerry-wang-RwjNCum6tIE-unsplash.jpg'

const Banner4 = () => {
  return (
    <>
     <div className='mt-15 justify-center px-15 overflow-hidden'>
                     <div className=' flex flex-col mb-10  lg:flex-row'>
                         <img src={banpic3} alt="" className=' lg:w-[40%] lg:rounded-2xl transition-transform duration-300 ease-in-out transform hover:scale-105' />
                         <div className='gap-4 lg:px-20'>
                             <h2 className='mt-5 font-sans text-2xl mb-6 transition-transform duration-300 ease-in-out transform hover:scale-105'>Child-Centered Approach</h2>
                             <p className='transition-transform duration-300 ease-in-out transform hover:scale-105'>We prioritize a child-centered approach, 
                                tailoring learning experiences to each child's unique interests and needs.
                                 This method encourages active participation and engagement, ensuring that children feel valued and motivated.</p>
                         </div>
                    </div>
     
     
                     <div className='flex flex-col mb-10 lg:flex-row '>
                         <img src={banpic4} alt="" className=' lg:w-[40%] lg:rounded-2xl transition-transform duration-300 ease-in-out transform hover:scale-105' />
                         <div className='gap-3 lg:px-20'>
                         <h2 className='mt-5 font-sans text-3xl mb-5 transition-transform duration-300 ease-in-out transform hover:scale-105'>Holistic Development</h2>
                         <p className='transition-transform duration-300 ease-in-out transform hover:scale-105'>Our philosophy emphasizes holistic development, 
                            addressing cognitive, emotional, social, and physical growth.
                             We believe that nurturing all aspects of a child's development 
                             leads to well-rounded individuals who are ready to thrive.</p>
                         </div>
                   </div>
                    <div className='flex flex-col mb-10 lg:flex-row '>
                         <img src={banpic5} alt="" className=' lg:w-[40%] lg:rounded-2xl transition-transform duration-300 ease-in-out transform hover:scale-105' />
                         <div className='gap-3 lg:px-20'>
                         <h2 className='mt-5 font-sans text-3xl mb-5 transition-transform duration-300 ease-in-out transform hover:scale-105'>Collaborative Learning</h2>
                         <p className='transition-transform duration-300 ease-in-out transform hover:scale-105'>We encourage collaborative learning where children work together on projects and activities.
                             This fosters teamwork and helps children learn from one another,
                              building essential social skills in a supportive community.</p>
                         </div>
                   </div>
             </div>
    </>
  )
}

export default Banner4
