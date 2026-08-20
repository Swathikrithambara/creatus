import { useState } from 'react'


import './App.css'

import {BrowserRouter,Routes,Route} from 'react-router-dom'
import Home from './Pages/Home'
import Contactform from './Pages/Contactform'
import Mainlayout from './Pages/Mainlayout'
import Navbar from './Components/Navbar'
import Footer from './Components/Footer'

function App() {
 

  return (
    <>
    <BrowserRouter>
    <Navbar/>
    <Routes>
      <Route path='/' element={<Home/>}/>
      {/* <Route path='/contact' element={<Mainlayout/>}/> */}
    </Routes>
    <Footer/>
    </BrowserRouter>
    
    </>
  )
}

export default App
