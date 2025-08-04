import React from 'react'
import imageslogo from '../assets/images/1_book_human.jpg'
import { Link } from 'react-router-dom'
import { GiHamburgerMenu } from "react-icons/gi"
import { useState } from 'react'


const Navbar = () => {

  const [isOpen, setIsOpen] = useState(false);

  const toggleMenu = () => {
    setIsOpen(!isOpen);
  }
  return (
    <>
    <div className='relative   mt-9 border-b-1 bg-white w-full text-black'>
        <div className='flex flex-row lg:justify-between  px-15 lg:px-20 py-4'>
                 <Link to="/"> <img src={imageslogo} alt="" className='w-[30%] lg:hidden' /></Link>
                  <div className='  flex items-center'> 
               {isOpen ? (
                <GiHamburgerMenu className="text-2xl cursor-pointer" onClick={toggleMenu} />
              ) : (
                <GiHamburgerMenu className="text-2xl cursor-pointer" onClick={toggleMenu} />
              )}

             {( isOpen && (<div className='absolute top-12 left-0 w-full bg-white shadow-lg z-10'>
                <ul className='flex flex-col p-4 space-y-2'>
                  <Link to="/"  className="relative after:content-[''] after:absolute after:left-0 after:bottom-0 after:h-[2px] after:w-0 after:bg-black after:transition-all hover:after:w-full">Early Childhood Education</Link>
                <Link to="/Primaryedu" className="relative after:content-[''] after:absolute after:left-0 after:bottom-0 after:h-[2px] after:w-0 after:bg-black after:transition-all hover:after:w-full">Primary Education</Link>
                <Link to="/Secondaryedu" className="relative after:content-[''] after:absolute after:left-0 after:bottom-0 after:h-[2px] after:w-0 after:bg-black after:transition-all hover:after:w-full">Secondary Education</Link>
                <Link to="/Extracurricular" className="relative after:content-[''] after:absolute after:left-0 after:bottom-0 after:h-[2px] after:w-0 after:bg-black after:transition-all hover:after:w-full">Extracurricular Activity</Link>
                <Link to="/Admissionedu" className="relative after:content-[''] after:absolute after:left-0 after:bottom-0 after:h-[2px] after:w-0 after:bg-black after:transition-all hover:after:w-full">Admission and Enrollment</Link>
                <Link to="/" className="relative after:content-[''] after:absolute after:left-0 after:bottom-0 after:h-[2px] after:w-0 after:bg-black after:transition-all hover:after:w-full">School Gallery</Link>
                </ul>
              </div>))}
               <div className='  border-b-1 hidden lg:flex flex-row   mt-9  space-x-5 list-none text-x  '>
                <Link to="/"  className="relative after:content-[''] after:absolute after:left-0 after:bottom-0 after:h-[2px] after:w-0 after:bg-black after:transition-all hover:after:w-full">Early Childhood Education</Link>
                <Link to="/Primaryedu" className="relative after:content-[''] after:absolute after:left-0 after:bottom-0 after:h-[2px] after:w-0 after:bg-black after:transition-all hover:after:w-full">Primary Education</Link>
                <Link to="/Secondaryedu" className="relative after:content-[''] after:absolute after:left-0 after:bottom-0 after:h-[2px] after:w-0 after:bg-black after:transition-all hover:after:w-full">Secondary Education</Link>
                <img src={imageslogo} alt="" className='w-[10%]' />
                <Link to="/Extracurricular" className="relative after:content-[''] after:absolute after:left-0 after:bottom-0 after:h-[2px] after:w-0 after:bg-black after:transition-all hover:after:w-full">Extracurricular Activity</Link>
                <Link to="/Admissionedu" className="relative after:content-[''] after:absolute after:left-0 after:bottom-0 after:h-[2px] after:w-0 after:bg-black after:transition-all hover:after:w-full">Admission and Enrollment</Link>
                <Link to="/" className="relative after:content-[''] after:absolute after:left-0 after:bottom-0 after:h-[2px] after:w-0 after:bg-black after:transition-all hover:after:w-full">School Gallery</Link>
            </div>

           </div>
        </div>
    </div>
    </>
  )
}

export default Navbar

