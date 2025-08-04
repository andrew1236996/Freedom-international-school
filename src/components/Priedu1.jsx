import React from 'react'
import childpic from '../assets/images/gabe-pierce-zLW0l1NyrFQ-unsplash.jpg'
import childpic2 from '../assets/images/husniati-salma-U63WVnKpOws-unsplash.jpg'
import childpic3 from '../assets/images/nguyen-minh-kien-GY-8xjADiJU-unsplash.jpg'


const Priedu1 = () => {
  return (
    <>
     <div className=' bg-amber-950'>
        <div className='mx-auto lg:w-[40%]  items-center'>
         <h1 className='flex justify-center text-3xl w-[100%] lg:text-4xl mb-5'>The Cornerstone of Learning</h1>
         <h4 className='text-balance ml-15 justify-center  lg:ml-auto'>Discover why early childhood education is essential for your child's growth.</h4>
        </div>
        <div className='mt-10 flex flex-col  w-[100%] px-10 items-center lg:flex-row justify-center lg:w-full gap-2 overflow-hidden'>
            <div className='relative group  mt-5'>
            <img src={childpic} alt="" className='w-auto lg:w-auto  lg:h-60 lg:rounded-2xl transition-opacity duration-300 ease-in-out opacity-100 group-hover:opacity-70' />
            <h1 className='mt-5 font-sans text-xl'>Emotional development </h1>
            <h3 className='text-white mt-2'>february 29 2024</h3>
            <p className='text-sm mt-2'>during early days children experinces signficant emotional development.Early childhood</p>
            </div>
            <div className='relative group mt-5 text-xl'>
            <img src={childpic2} alt="" className='w-auto lg:w-auto lg:h-60  lg:rounded-2xl  transition-opacity duration-300 ease-in-out opacity-100 group-hover:opacity-70  '/>
            <h1 className='mt-5 font-sans'>Introducing Literacy and Numeracy</h1>
            <h3 className='text-white mt-2'>november 29 2025</h3>
            <p className='text-sm mt-2'>during early days children experinces signficant emotional development.Early childhood</p>
            </div>
            <div className='relative group mt-5 text-xl'>
            <img src={childpic3} alt="" className='w-auto lg:w-auto lg:h-60 lg:rounded-2xl transition-opacity duration-300 ease-in-out opacity-100 group-hover:opacity-70  ' />
            <h1 className='mt-5 font-sans' >Building Social Skills </h1>
            <h3 className='text-white mt-2'>december 29 2024</h3>
            <p className='text-sm mt-2'>during early days Early childhood</p>
            </div>
        </div>
        
    </div> 
    </>
  )
}

export default Priedu1
