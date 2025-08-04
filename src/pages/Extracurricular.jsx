import React from 'react'
import Extracurrv from '../components/Extracurrv'
import Navbar from '../components/Navbar'
import Extracurrv1 from '../components/Extracurrv1'
import Bannerfoot from '../components/Bannerfoot'
import Extracurrv2 from '../components/Extracurrv2'
import Extracurrv3 from '../components/Extracurrv3'

const Extracurricular = () => {
  return (
    <div>
        <Navbar/>
      <Extracurrv/>
      <Extracurrv1/>
      <Extracurrv2/>
        <Extracurrv3/>
        {/* <Extracurrv4/> */}  
      <Bannerfoot/>
    </div>
  )
}

export default Extracurricular
