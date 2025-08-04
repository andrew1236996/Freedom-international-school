import React from 'react'
import bannpic from '../assets/images/nguyen-minh-kien-GY-8xjADiJU-unsplash.jpg'
import bannpic1 from '../assets/images/nguyen-minh-kien-GY-8xjADiJU-unsplash.jpg'

const priedu = () => {
  return (
  <>
   <div className='bg-amber-950'>
         <div className='mx-auto lg:w-[40%] items-center'>
         <h1 className='flex justify-center text-4xl w-[100%] px-10 lg:text-4xl mb-5 text-center'>Curriculum Overview</h1>
         <h4 className='text-balance ml-10 text-center justify-center  lg:ml-auto'>Building Strong Foundations for Lifelong Learning</h4>
        </div>

        <div className='mt-15 justify-center px-15 overflow-hidden'>
                <div className=' flex flex-col mb-10  lg:flex-row'>
                    <img src={bannpic} alt="" className=' lg:w-[40%] lg:rounded-2xl transition-transform duration-300 ease-in-out transform hover:scale-105' />
                    <div className='gap-4 lg:px-20'>
                        <h2 className='mt-5 font-sans text-2xl mb-6 transition-transform duration-300 ease-in-out transform hover:scale-105'>Mathematics Mastery</h2>
                        <p className='transition-transform duration-300 ease-in-out transform hover:scale-105'>Our Mathematics curriculum focuses on
                             developing essential skills such as number recognition, basic operations, and problem-solving techniques.
                              Through engaging activities and hands-on learning, students build a solid foundation in mathematical concepts that will serve them throughout their academic
                             journey. We emphasize real-world applications to make math both relevant and exciting..</p>
                    </div>
               </div>


                <div className='flex flex-col mb-10 lg:flex-row '>
                    <img src={bannpic1} alt="" className=' lg:w-[40%] lg:rounded-2xl transition-transform duration-300 ease-in-out transform hover:scale-105' />
                    <div className='gap-3 lg:px-20'>
                    <h2 className='mt-5 font-sans text-3xl mb-5 transition-transform duration-300 ease-in-out transform hover:scale-105'>English Language Arts</h2>
                    <p className='transition-transform duration-300 ease-in-out transform hover:scale-105'>The English Language Arts program aims to enhance reading, 
                        writing, and comprehension skills. Students are exposed to a variety of texts and genres,
                         fostering a love for literature while honing their analytical abilities.
                          Writing assignments encourage creativity and self-expression,
                         allowing students to communicate effectively and confidently.</p>
                    </div>
              </div>

              <div className='flex flex-col mb-10 lg:flex-row '>
                    <img src={bannpic1} alt="" className=' lg:w-[40%] lg:rounded-2xl transition-transform duration-300 ease-in-out transform hover:scale-105' />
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

export default priedu