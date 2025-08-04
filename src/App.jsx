import React from 'react'
import Homes from './pages/Homes'
import { BrowserRouter as Router,Routes ,Route} from 'react-router-dom'
import Navbar from './components/Navbar'
import Banner from './components/banner'
import Banner2 from './components/Banner2'
import Banner3 from './components/Banner3'
import Banner4 from './components/Banner4'
import Banner5 from './components/Banner5'
import Bannerfoot from './components/Bannerfoot'
import Primaryedu from './pages/Primaryedu'
import Priedu from './components/Priedu'
import Priedu1 from './components/Priedu1'
import Priedu2 from './components/Priedu2'
import Priedu3 from './components/Priedu3'
import Secondaryedu from './pages/secondaryedu' 
import Secedu from './components/Secedu'
import Secedu1 from './components/Secedu1'
import Secedu2 from './components/Secedu2'
import Extracurricular from './pages/Extracurricular'
import Extracurrv from './components/Extracurrv'
import Extracurrv1 from './components/Extracurrv1'
import Extracurrv2 from './components/Extracurrv2'
import Extracurrv3 from './components/Extracurrv3'
import Admissionedu from './pages/Admissionedu'
import Admission1 from './components/Admission1'
import Admission2 from './components/Admission2'
import Admission3 from './components/Admission3'
import Admission4 from './components/Admission4'
import Admission5 from './components/Admission5'



const App = () => {
  return (
    <div>
      <Router>
        <Routes>
          <Route path='/' element={<Homes/>}></Route>
          <Route path='/navbar' element={<Navbar/>}></Route>
          <Route path='/banner' element={<Banner/>}></Route>
          <Route path='/banner2' element={<Banner2/>}></Route>
          <Route path='/banner3' element={<Banner3/>}></Route>
          <Route path='/banner4' element={<Banner4/>}></Route>
          <Route path='/banner5' element={<Banner5/>}></Route>
          <Route path='Bannerfoot' element={<Bannerfoot/>}></Route>
          <Route path='/primaryedu' element={<Primaryedu/>}></Route>
          <Route path='/priedu' element={<Priedu/>}></Route>
          <Route path='/priedu1' element={<Priedu1/>}></Route>
          <Route path='/priedu2' element={<Priedu2/>}></Route> 
          <Route path='/priedu3' element={<Priedu3/>}></Route>
          <Route path='/secondaryedu' element={<Secondaryedu/>}></Route>
          <Route path='/Secedu' element={<Secedu/>}></Route>
           <Route path='/Secedu1' element={<Secedu1/>}></Route> 
           <Route path='/Secedu2' element={<Secedu2/>}></Route>
           <Route path='/Extracurricular' element={<Extracurricular/>}></Route>
          <Route path='/Extracurrv' element={<Extracurrv/>}></Route>  
          <Route path='/Extracurrv1' element={<Extracurrv1/>}></Route>
          <Route path='/Extracurrv2' element={<Extracurrv2/>}></Route>
          <Route path='/Extracurrv3' element={<Extracurrv3/>}></Route>
          <Route path='/Admissionedu' element={<Admissionedu/>}></Route>
          <Route path='/Admission1' element={<Admission1/>}></Route>
          <Route path='/Admission2' element={<Admission2/>}></Route>
          <Route path='/Admission3' element={<Admission3/>}></Route>
         <Route path='/Admission4' element={<Admission4/>}></Route>
         <Route path='/Admission5' element={<Admission5/>}></Route>
        </Routes>
      </Router>
    </div>
  )
}

export default App
