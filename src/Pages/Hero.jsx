import React, { useEffect, useRef } from 'react'
import {gsap} from 'gsap'
import { useGSAP } from '@gsap/react'
import cad_model from '../assets/images/cad_model.png'
import scanner_light from '../assets/images/scanner-light.png'
export default function Hero() {
    const wrapofimg=useRef(null)
    const imgs=useRef(null)


useEffect(()=>{
    wrapofimg.current.addEventListener('mousemove',(e)=>{
        const rect=wrapofimg.current.getBoundingClientRect()
        const x=(e.clientX-rect.left)/ rect.width-0.5 
        const y=(e.clientY-rect.top)/rect.height-0.5 


        gsap.to(imgs.current,{
            x:x*300,
            y:y*200,
            scale:1.1,
            duration:0.6,
            ease:'power3.out'
        })

    })
    wrapofimg.current.addEventListener('mouseleave',()=>{
        gsap.to(imgs.current,{
            x:0,
            y:0,
            scale:1,
            duration:0.6,
            ease:'power3.out'
        })

    })
    },[])

const timelineref=useRef(null)

    useGSAP(()=>{
         timelineref.current=gsap.timeline({
          repeat:1,
          repeatDelay:1,
          duration:0.4,
          yoyo:true,
          paused:true
         })
        timelineref.current.to('#out-of-box',{
            
    backgroundColor:'transparent',
    
    duration:1,
    ease: 'back.inOut',
  })
  .to('#out-of-box', {
    x: 110,

    padding: 10,
    borderRadius: 10,
    
    backgroundColor: 'cyan',
    
    duration: 1,
    ease: 'back.inOut',

        })
    })

const gsaptimeline=()=>{
    timelineref.current.restart()
}

  return (
    <div className='w-full bg-black overflow-x-hidden'>
        <div className=' hero-sec flex w-full flex-col lg:flex-row justify-center items-center mb-0 mt-5 min-h-[600px] md:min-h-[700px] lg:min-h-screen'>
            <div className='left order-1  text-light hero-head'>
                <h6 className='hero-heading'> Convert Physical Parts to Production-Ready CAD Models</h6>
                <p className='hero-para'>High-accuracy reverse engineering for manufacturing, mining and automotive. Get STL to STEP/IGES conversion with guaranteed accuracy.</p>
                <div>
                   <button
  onMouseEnter={gsaptimeline}
  onClick={() => {
    document.getElementById("contact")?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  }}
  id="out-of-box"
  className="mt-3 bg-[cyan-400] border px-3 py-3"
>
  Get a Quote
</button>
                </div>
            </div>
            <div className='right order-2 flex-column mb-0'>
                <div className='scanner-img-hvr'>
                      <img src={scanner_light} className='w-50' alt="" ref={imgs} />

                </div>
                <div className='hero-model' ref={wrapofimg}>
                <img src={cad_model}  alt="" /></div>
            </div>
        </div>
    </div>
  )
}
