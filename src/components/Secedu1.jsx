import React from 'react'
import bannpic from '../assets/images/nguyen-minh-kien-GY-8xjADiJU-unsplash.jpg'
import bannpic1 from '../assets/images/nguyen-minh-kien-GY-8xjADiJU-unsplash.jpg'

const Secedu1 = () => {
  return (
  <>
  <div className='bg-amber-950'>
         <div className='mx-auto lg:w-[40%] items-center'>
         <h1 className='flex  text-balance  justify-center text-4xl w-[100%]  lg:text-3xl mb-5 text-center py-10'>Specialization for Future Success</h1>
         <h4 className='text-balance ml-10 text-center justify-center  lg:ml-auto'>Preparing Students for Higher Education and Careers</h4>
        </div>

        <div className='mt-15 justify-center px-15 overflow-hidden'>
                 <div className=' flex flex-col mb-10  lg:flex-row'>
                    <img src={bannpic} alt="" className=' lg:w-[40%]  transition-transform duration-300 ease-in-out transform hover:scale-105' />
                    <div className='gap-4 lg:px-20'>
                        <h2 className='mt-5 font-sans text-2xl mb-6 transition-transform duration-300 ease-in-out transform hover:scale-105'>Advanced Subject Offerings</h2>
                        <p className='transition-transform duration-300 ease-in-out transform hover:scale-105'>Senior Secondary School provides a 
                            more specialized curriculum where students can choose subjects based on their interests and career aspirations. With advanced courses in Mathematics, Sciences, Arts, and Humanities,
                             students are equipped to excel in their chosen fields of study.</p>
                    </div>
               </div>
                <div className='flex flex-col mb-10 lg:flex-row '>
                    <img src={bannpic1} alt="" className=' lg:w-[40%]  transition-transform duration-300 ease-in-out transform hover:scale-105' />
                    <div className='gap-3 lg:px-20'>
                    <h2 className='mt-5 font-sans text-3xl mb-5 transition-transform duration-300 ease-in-out transform hover:scale-105'>Preparation for Higher Education</h2>
                    <p className='transition-transform duration-300 ease-in-out transform hover:scale-105'>The curriculum emphasizes critical thinking,
                         independent research, and analytical skills, which are essential for success in higher education. Students learn to conduct thorough investigations and present their findings effectively,
                         ensuring they are well-prepared for university-level challenges.</p>
                    </div>
              </div>

              <div className='flex flex-col mb-10 lg:flex-row '>
                    <img src={bannpic1} alt="" className=' lg:w-[40%]  transition-transform duration-300 ease-in-out transform hover:scale-105' />
                    <div className='gap-3 lg:px-20'>
                    <h2 className='mt-5 font-sans text-3xl mb-5 transition-transform duration-300 ease-in-out transform hover:scale-105'>Skills for the Future</h2>
                    <p className='transition-transform duration-300 ease-in-out transform hover:scale-105'>In addition to academic subjects, 
                        the Senior Secondary curriculum focuses on developing skills such as leadership, creativity, and entrepreneurship.
                         These competencies are vital for students to thrive in a competitive job market and contribute positively to society.</p>
                    </div>
              </div>
        </div>
      </div>

  </>
  )
}

export default Secedu1
