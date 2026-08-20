import React, { useEffect, useRef } from 'react'
import autodesk_inventor from '../assets/images/autodesk_inventor.png'
import autodesk_logo from '../assets/images/autodesk_logo.png'
import ptc_creo from '../assets/images/ptc_creo.png'
import hexagonstacked from '../assets/images/hexagonstacked1.svg'
import onshapestacked from '../assets/images/onshapestacked1.svg'
import polyworksstacked from '../assets/images/polyworksstacked.svg'
import rhinologo from '../assets/images/rhinologo.png'
import gsap from 'gsap'

const logos = [
  autodesk_inventor,
  autodesk_logo,
  ptc_creo,
  hexagonstacked,
  onshapestacked,
  polyworksstacked,
  rhinologo,
]

export default function Logoscroll() {

  const wrapref = useRef()

  useEffect(() => {

    const wrap = wrapref.current
    const track = wrap.querySelector('.logo-path')

    const speed = 1

    let animationFrame

    const moveLogos = () => {

      const items = Array.from(track.children)

      items.forEach((item) => {

        let x = gsap.getProperty(item, 'x')

        x -= speed

        const itemRect = item.getBoundingClientRect()
        const wrapRect = wrap.getBoundingClientRect()

        // If logo completely leaves the left side
        if (itemRect.right <= wrapRect.left) {

          // Put this logo at the end
          track.appendChild(item)

          // Reset its individual transform
          x = 0
        }

        gsap.set(item, {
          x: x
        })

      })

      animationFrame = requestAnimationFrame(moveLogos)
    }

    animationFrame = requestAnimationFrame(moveLogos)

    return () => {
      cancelAnimationFrame(animationFrame)
    }

  }, [])

  return (
    <div
      className="max-w-6xl logo-wrapper-div"
      ref={wrapref}
    >
      <div className="logo-path ">

        {logos.map((itemlogo, i) => (

          <div
            key={i}
            className="logo-item shadow-[0_10px_35px_rgba(80,201,195,0.5)]"
          >
            <img
              src={itemlogo}
              alt=""
            />
          </div>

        ))}

      </div>
    </div>
  )
}