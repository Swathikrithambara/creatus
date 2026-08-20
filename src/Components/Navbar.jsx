import React, { useRef, useState } from 'react'
import gsap from 'gsap'
import { useGSAP } from '@gsap/react'
import creatuslogo from '../assets/images/creatuslogo.png'
import {FaBars, FaPhone, FaXmark} from 'react-icons/fa6'

export default function Navbar() {
    const textref=useRef()
    const btntext="Request a quote"
    const onmouseenter=()=>{
        const letters=textref.current.querySelectorAll('.letter')
        gsap.killTweensOf(letters)
        gsap.to(letters,{
            y:-6,
            duration:0.2,
            stagger:0.05,
             ease:'power2.out',
            repeat:1,
            yoyo:true
           

        })
    }
    const onmouseleave=()=>{
         const letters=textref.current.querySelectorAll('.letter')
          gsap.killTweensOf(letters)
         gsap.to(letters,{
            y:0,
             duration:0.2,
            stagger:0.02,
            ease:'power2.out'
           
         })

    }

const[isopen,setIsopen]=useState(false)

const tl=useRef()
const container=useRef()

useGSAP (()=>{
    if(!isopen) return 
   
   gsap.set('.nav_link_item', { y: '100%', opacity: 0 })
 tl.current=gsap.timeline()
  .fromTo('.nav_closed_overlay',{
    clipPath: 'polygon(0% 0%, 100% 0%, 100% 0%, 0% 0%)'
  },
  {
    duration:1.25,
    clipPath:"polygon(0% 0%,100% 0%,100% 100%,0% 100%)",
    ease:'power4.inOut'
  })
  .to('.nav_link_item',{
    y:'100%',
    opacity:1,
    duration:1,
    stagger:0.1,
    ease:'back.out(1/7)',
    delay:-0.75

  })

},{scope:container,dependencies: [isopen]})
const opennavbar=()=>{
    setIsopen(true)
}

  return (
    <div ref={container} className='relative bg-transparent'>
        <div className='py-4 h-20 absolute max-w-7xl mx-auto top-10  navbar-sec ' >
            <div className='inner-nav max-w-6xl w-full mx-auto flex items-center justify-between px-4 '>
                <div className='logo object-cover'>
                    <img src={creatuslogo} className='w-30' alt="" />

                </div>
                <ul className='flex gap-3 flex items-center nav-right-end'>
                    <li className='contact-nav flex gap-2 items-center'>
                        <FaPhone size={15}/>
                        <a href="">02 4030 2314</a>
                    </li>
                    <li>
                        <a href=""  ref={textref} onMouseEnter={onmouseenter} onMouseLeave={onmouseleave} className='button-get-quote flex px-3 py-3 items-center bg-black border-0 rounded-md' >
                       
                        {btntext.split('').map((charcter,index)=>(
                        <span className='letter inline-block ' key={index} style={{whiteSpace:charcter ===' ' ? 'pre' :'normal'}}>{charcter===''? '\u00A0': charcter}
                            </span>
                        ))}
                        </a>
                        </li>
                        <li>
                            <FaBars className='bars' size={16} onClick={opennavbar} />
                        </li>
                </ul>
            </div>
        </div>

    {isopen&&(
        <div className='nav_closed w-ful fixed absolute inset-0 z-[1000] flex items-center '>
            <div className='nav_closed_overlay w-full  absolute inset-0 z-[1000] absolute flex justify-between '>
                <div className='logosec object-cover'>
                    <img src={creatuslogo} className='w-30 logo-small' alt="" />
                </div>
                  <div className='nav_closed_links'>
                    <ul>
                        <li className='overflow-hidden'>
                            <a href="" className='nav_link_item'>Home</a>
                        </li>
                          <li className='overflow-hidden'>
                            <a href="" className='nav_link_item'>Industries</a>
                        </li>
                          <li className='overflow-hidden'>
                            <a href=""  className='nav_link_item'>Service</a>
                        </li>
                          <li className='overflow-hidden'>
                            <a href="" className='nav_link_item'>About us</a>
                        </li>
                          <li className='overflow-hidden'>
                            <a href=""  className='nav_link_item'>Gallery</a>
                        </li>
                         <li className='overflow-hidden'>
                            <a href=""  className='nav_link_item'>Contactus</a>
                        </li>
                         <li className='overflow-hidden'>
                            <a href=""  className='nav_link_item'>Blog</a>
                        </li>
                    </ul>
                  </div>
                    <div>
                        <span className='close-btn'>
                            <FaXmark size={20} onClick={()=>setIsopen(false)} />
                        </span>
                    </div>
                </div>
                {/* <div className='icon-sec-nav-closed'>

                </div> */}


            </div>
    )}


    </div>
  )
}
