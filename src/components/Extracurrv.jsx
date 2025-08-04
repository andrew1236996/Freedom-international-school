import React from 'react'
import bannpic from '../assets/images/nguyen-minh-kien-GY-8xjADiJU-unsplash.jpg'
import bannpic1 from '../assets/images/nguyen-minh-kien-GY-8xjADiJU-unsplash.jpg'

const Extracurrv = () => {
  return (
    <div>
        <div className='bg-amber-950'>
                 <div className='mx-auto lg:w-[40%] items-center'>
                 <h1 className='flex  text-balance  justify-center text-4xl w-[100%]  lg:text-3xl mb-5 text-center py-10'>Engaging Sports Programs</h1>
                 <h4 className='text-balance ml-10 text-center justify-center  lg:ml-auto'>Promoting Health and Team Spirit</h4>
                </div>
        
                <div className='mt-15 justify-center px-15 overflow-hidden'>
                        <div className=' flex flex-col mb-10  lg:flex-row'>
                            <img src={bannpic} alt="" className=' lg:w-[45%]  transition-transform duration-300 ease-in-out transform hover:scale-105' />
                            <div className='gap-4 lg:px-20'>
                                <h2 className='mt-5 font-sans text-2xl mb-6 transition-transform duration-300 ease-in-out transform hover:scale-105'>Team Sports</h2>
                                <p className='transition-transform duration-300 ease-in-out transform hover:scale-105'>Our team sports programs include soccer, basketball, and volleyball, designed to foster teamwork and enhance physical fitness. Students learn the fundamentals of each sport while developing critical social skills and sportsmanship.
                                     These activities not only improve physical health but also boost self-esteem and resilience.</p>
                            </div>
                       </div>
                        <div className='flex flex-col mb-10 lg:flex-row '>
                            <img src={bannpic1} alt="" className=' lg:w-[45%]  transition-transform duration-300 ease-in-out transform hover:scale-105' />
                            <div className='gap-3 lg:px-20'>
                            <h2 className='mt-5 font-sans text-3xl mb-5 transition-transform duration-300 ease-in-out transform hover:scale-105'>Individual Sports</h2>
                            <p className='transition-transform duration-300 ease-in-out transform hover:scale-105'>We offer a variety of individual sports such as athletics, swimming, and gymnastics. These programs focus on personal development, discipline, and goal-setting.
                                 Students receive personalized coaching to refine their skills and achieve their personal best in a supportive environment.</p>
                            </div>
                      </div>
        
                      <div className='flex flex-col mb-10 lg:flex-row '>
                            <img src={bannpic1} alt="" className=' lg:w-[45%]  transition-transform duration-300 ease-in-out transform hover:scale-105' />
                            <div className='gap-3 lg:px-20'>
                            <h2 className='mt-5 font-sans text-3xl mb-5 transition-transform duration-300 ease-in-out transform hover:scale-105'>Fitness and Wellness</h2>
                            <p className='transition-transform duration-300 ease-in-out transform hover:scale-105'>Our fitness programs include yoga and aerobics, emphasizing holistic well-being and stress management. These classes cater to all skill levels and promote healthy lifestyle choices among students.
                                 By integrating physical activity into their routine, students develop lifelong habits for maintaining good health.</p>
                            </div>
                      </div>
                </div>
              </div>
    </div>
  )
}

export default Extracurrv