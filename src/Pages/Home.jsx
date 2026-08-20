import React from 'react'
import Hero from './Hero'
import Mainlayout from './Mainlayout'
// import Navbar from '../Components/Navbar'
import Logoscroll from '../Components/Logoscroll'

export default function Home() {
  return (
    <div>
        {/* <Navbar/> */}

        <Hero/>
    <Logoscroll/>
        <Mainlayout/>
    </div>
     
  )
}
