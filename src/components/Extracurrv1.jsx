import React from 'react'
import bannpic from '../assets/images/nguyen-minh-kien-GY-8xjADiJU-unsplash.jpg'
import bannpic1 from '../assets/images/nguyen-minh-kien-GY-8xjADiJU-unsplash.jpg'


const Extracurrv1 = () => {
  return (
  <>
   <div className='bg-amber-950'>
         <div className='mx-auto lg:w-[40%] items-center'>
         <h1 className='flex  text-balance  justify-center text-4xl w-[100%]  lg:text-3xl mb-5 text-center py-10'>Creative Arts Programs</h1>
         <h4 className='text-balance ml-10 text-center justify-center  lg:ml-auto'>Nurturing Creativity Through Art and Music</h4>
        </div>

        <div className='mt-15 justify-center px-15 overflow-hidden'>
                <div className=' flex flex-col mb-10  lg:flex-row bg-amber-100 py-6' >
                    <img src={bannpic} alt="" className=' lg:w-[40%] px-4 lg:rounded-2xl transition-transform duration-300 ease-in-out transform hover:scale-105' />
                    <div className='gap-4 text-center lg:px-20'>
                        <h2 className='mt-5 font-sans text-2xl mb-6 transition-transform duration-300 ease-in-out transform hover:scale-105'>Visual Arts</h2>
                        <p className='transition-transform duration-300 ease-in-out transform hover:scale-105'>Our visual arts program encourages students to explore their creativity through painting, drawing, and sculpture. With access to various materials and techniques, students express themselves while learning about art history and appreciation.
                         This program not only enhances artistic skills but also fosters critical thinking and problem-solving.</p>
                         <a href="#">learn more</a>
                    </div>
               </div>
                <div className='flex flex-col mb-10 lg:flex-row text-center  bg-amber-100 py-6'>
                    <img src={bannpic1} alt="" className=' px-4 lg:w-[40%] lg:rounded-2xl transition-transform duration-300 ease-in-out transform hover:scale-105' />
                    <div className='gap-3 lg:px-20'>
                    <h2 className='mt-5 font-sans text-3xl mb-5 transition-transform duration-300 ease-in-out transform hover:scale-105'>Music Education</h2>
                    <p className='transition-transform duration-300 ease-in-out transform hover:scale-105'>Our music education program offers students the opportunity to learn various instruments, music theory, and composition. Through individual and group lessons, students develop their musical talents while gaining an appreciation for different genres and cultures.
                         This program not only enhances musical skills but also promotes discipline and teamwork.</p>
                          <a href="#">learn more</a>
                    </div>
              </div>

              <div className='flex flex-col mb-10 text-center lg:flex-row  bg-amber-100 py-6'>
                    <img src={bannpic1} alt="" className='px-4 lg:w-[40%] lg:rounded-2xl transition-transform duration-300 ease-in-out transform hover:scale-105' />
                    <div className='gap-3 lg:px-20'>
                    <h2 className='mt-5 font-sans text-3xl mb-5 transition-transform duration-300 ease-in-out transform hover:scale-105'>Performing Arts</h2>
                    <p className='transition-transform duration-300 ease-in-out transform hover:scale-105'>Our performing arts program includes drama, dance, and public speaking, allowing students to build confidence and express themselves. Through performances and competitions, students develop communication skills and stage presence. 
                        This program helps cultivate a sense of community and enhances interpersonal skills.</p>
                         <a href="#">learn more</a>
                    </div>
              </div>
        </div>
      </div>

  </>
  )
}

export default Extracurrv1
