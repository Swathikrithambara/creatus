import React from 'react'
import Contactform from './Contactform'
import {
  FaMountain,
  FaCar,
  FaIndustry,
  FaLandmark,
  FaClock
} from 'react-icons/fa6'
import MiningHeavyIndustry from '../assets/images/MiningHeavyIndustry.jpeg'
import AutomotiveAerospace from '../assets/images/AutomotiveAerospace.jpeg'
import Manufacturing from '../assets/images/Manufacturing.jpeg'
import ArchitectureHeritage from '../assets/images/ArchitectureHeritage.jpeg'
import Precision3DScanning from '../assets/images/Precision3DScanning.png'
import PointCloudProcessing from '../assets/images/PointCloudProcessing.png'
import ParametricModelling from '../assets/images/ParametricModelling.png'
import no_dustbin_needed_icon from '../assets/images/no_dustbin_needed.png' 
import zero_fitment_risk_icon from '../assets/images/zero_fitment_risk_icon.png'




const industries = [
  {
    title: "Mining & Heavy Industry",
    description:
      "Accurately capture and reverse engineer large, complex components for mining and heavy industrial applications.",
    image: MiningHeavyIndustry,
    icon: <FaMountain />
  },
  {
    title: "Automotive & Aerospace",
    description:
      "Create precise digital models of automotive and aerospace components for inspection, modification and manufacturing.",
    image: AutomotiveAerospace,
    icon: <FaCar />
  },
  {
    title: "Manufacturing",
    description:
      "Transform physical components into production-ready CAD models for tooling, replacement parts and product development.",
    image: Manufacturing,
    icon: <FaIndustry />
  },
  {
    title: "Architecture & Heritage",
    description:
      "Digitally preserve complex structures, heritage objects and architectural details with accurate 3D scanning.",
    image: ArchitectureHeritage,
    icon: <FaLandmark />
  }
]

const features = [

  {
    number: "01",
    title: "Eliminate Downtime from Missing Prints",
    description:
      "Recover accurate component geometry when original drawings or prints are unavailable.",
      icon:no_dustbin_needed_icon
  },
  {
    number: "02",
    title: "Zero-Fitment Risk",
    description:
      "Create highly accurate digital models designed to match the physical component.",
      icon:zero_fitment_risk_icon
  }
]

export default function Mainlayout() {
  return (
    <div className="w-full bg-[#f5f7f7]">

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">

        <div className="grid grid-cols-1 lg:grid-cols-[1.4fr_1fr] gap-10 md:gap-12 lg:gap-20 py-8 sm:py-12 lg:py-16">

          {/* LEFT */}
          <main className="w-full min-w-0 border border-gray-200 bg-black rounded-xl overflow-hidden">

            {/* MAIN HEADING */}

            <div className="main-head px-5 sm:px-8 lg:px-10 pt-8 sm:pt-10 lg:pt-12">

              <h1 className="text-3xl sm:text-4xl lg:text-4xl font-semibold text-white leading-tight">
                Scan to CAD & Reverse Engineering Services in NSW
              </h1>

              <p className="mt-5 text-sm sm:text-base lg:text-lg leading-7 text-[#4b5563] max-w-3xl ">
                High-accuracy reverse engineering for manufacturing,
                mining and automotive. Get STL to STEP/IGES conversion
                with guaranteed accuracy.
              </p>

            </div>


            {/* SOLUTION SECTION */}

            <div className="solution-section px-5 sm:px-8 lg:px-10">

              <section className="w-full py-12 sm:py-16 lg:py-20 ">

                <div className="w-full">

                  {/* Heading */}

                  <div className="mb-8 sm:mb-10 lg:mb-14  ">

                    <span className="text-xs sm:text-sm uppercase tracking-[0.2em] text-[#50C9C3]">
                      Tailored 3D Solutions
                    </span>

                    <h2 className="mt-3 text-2xl sm:text-3xl lg:text-4xl text-[#4b5563] font-semibold leading-tight max-w-3xl">
                      Tailored 3D Solutions for Your
                      Complex Engineering Challenges
                    </h2>

                  </div>


                  {/* CARDS */}
                  <h6 className='text-xs sm:text-sm uppercase tracking-[0.2em] text-[#50C9C3] mb-5'>Stop Struggling with <span className='font-bold'> Dumb</span> Files</h6>
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 gap-4 sm:gap-5 lg:gap-6">

                    {features.map((feature) => (

                      <div
                        key={feature.title}
                        className="flip-card relative w-full h-[160px] sm:h-[170px] lg:h-[180px]">

                        {/* FLIP INNER */}

                        <div className="flip-card-inner relative w-full h-full">

                          {/* FRONT */}

                          <div className="flip-card-front relative w-full h-full rounded-2xl border border-[#50C9C3]/20  bg-black overflow-hidden flex items-center  justify-center">

                            {/* Background glow */}

                            <div
                              className="absolute -right-16 -top-16 w-32 sm:w-40 h-20 sm:h-24 rounded-full bg-[#50C9C3]/10 blur-3xl" />

                            {/* ICON */}

                            <div className="relative w-30 h-16 sm:w-20 sm:h-20 flex items-center justify-center">

  {/* Soft glow behind icon */}
  <div className="absolute inset-2 rounded-full bg-[#50C9C3]/20 blur-xl" />

  {/* Icon */}
  <img src={feature.icon} alt="" className="relative z-10 w-[100%] h-[100%] object-cover drop-shadow-[0_0_8px_rgba(80,201,195,0.8)] drop-shadow-[0_0_20px_rgba(80,201,195,0.45)]"/>

</div>

                          </div>


                          {/* BACK */}

                          <div className="flip-card-back relative w-full h-full rounded-2xl  border border-[#50C9C3] bg-black overflow-hidden p-4 sm:p-5 flex flex-col justify-center" >

                            {/* Background glow */}

                            <div
                              className="absolute -right-16 -top-16 w-32 sm:w-40 h-20 sm:h-24 rounded-full bg-[#50C9C3]/10  blur-3xl" />

                            {/* CONTENT */}

                            <h3
                              className="relative text-base sm:text-sm lg:text-sm font-semibold leading-snug  text-white">
                              {feature.title}
                            </h3>

                            <p
                              className="relative mt-2 text-xs sm:text-sm leading-5 sm:leading-6 text-gray-400">
                              {feature.description}
                            </p>

                            {/* Bottom line */}

                            <div
                              className="absolute bottom-0 left-0 h-[3px] w-full bg-[#50C9C3]" />

                          </div>

                        </div>

                      </div>

                    ))}

                  </div>

                </div>
              </section>


              <section className="w-full py-12 sm:py-16 lg:py-20">

                {/* SECTION HEADING */}

                <div className="mb-8 sm:mb-10 lg:mb-12">

                  <span className="text-xs sm:text-sm uppercase tracking-[0.2em] text-[#50C9C3] ">
                    Industries
                  </span>

                  <h2 className="mt-3 text-2xl sm:text-3xl lg:text-4xl font-semibold leading-tight max-w-3xl text-[#4b5563]">
                    Comprehensive Scan-to-CAD Workflows
                    for Every Industry
                  </h2>

                </div>


                {/* CARDS */}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 lg:gap-6">

                  {industries.map((industry) => (

                    <div
                      key={industry.title}
                      className="relative w-full h-[280px]  sm:h-[300px] lg:h-[320px] rounded-2xl overflow-hidden shadow-md group " >

                      {/* BACKGROUND IMAGE */}

                      <img
                        src={industry.image}
                        alt={industry.title}
                        className="absolute inset-0 w-full  h-full object-cover transition-transform duration-700 group-hover:scale-105" />


                      {/* DARK OVERLAY */}

                      <div className="absolute inset-0 bg-black/50 transition-all duration-500 group-hover:bg-black/60 " />


                      {/* CONTENT */}

                      <div className=" relative z-10 h-full flex flex-col justify-end p-5 sm:p-6 lg:p-7 text-white">

                        {/* ICON */}

                        <div className="w-11 h-11 sm:w-12 sm:h-12  mb-4 rounded-full border border-[#50C9C3]/70 bg-[#50C9C3]/10 backdrop-blur-sm  flex items-center justify-center text-[#50C9C3] text-lg sm:text-xl ">
                          {industry.icon}
                        </div>


                        {/* TITLE */}

                        <h3 className="text-xl sm:text-2xl font-semibold leading-tight">
                          {industry.title}
                        </h3>


                        {/* DESCRIPTION */}

                        <p className="mt-2 text-sm sm:text-base leading-6 text-gray-200 max-w-xl">
                          {industry.description}
                        </p>

                      </div>

                    </div>

                  ))}

                </div>

              </section>

              {/* processing */}
              <section className="w-full bg-black px-4 py-16 sm:px-6 sm:py-20 lg:px-8 lg:py-24">

                {/* Heading */}
                <div className=" mb-12 max-w-4xl text-start sm:mb-16">
                  <span className="mb-3 inline-block text-sm font-medium uppercase tracking-[0.2em] text-cyan-400">
                    Our Process
                  </span>

                  <h2 className="text-[clamp(2rem,4vw,3.5rem)] mt-3 text-2xl sm:text-3xl lg:text-4xl font-semibold leading-tight max-w-3xl text-[#4b5563]">
                    Our 3-Step Reverse Engineering Process
                  </h2>

                  <p className="mt-4 text-base leading-relaxed text-gray-400 sm:text-lg">
                    From physical components to production-ready CAD models,
                    our process delivers precision at every stage.
                  </p>
                </div>

                {/* Steps */}
                <div className="mx-auto grid max-w-6xl grid-cols-1 gap-5 md:grid-cols-1">

                  {/* Step 1 */}
                  <div className="group relative overflow-hidden items-center justify-center text-center rounded-2xl border border-white/10 bg-white/[0.05] p-6 backdrop-blur-xl transition-all duration-300 hover:-translate-y-2 hover:border-cyan-400/40 hover:bg-white/[0.08]">

                    <div className="mb-6 flex h-30 w-30 items-center rounded-lg justify-center mx-auto rounded-x bg-cyan-400/10">
                      <img
                        src={Precision3DScanning}
                        alt="Point Cloud Processing"
                        className="p-4 rounded-2xl relative z-10 w-[100%] h-[100%] object-contain
               drop-shadow-[0_0_8px_rgba(80,201,195,0.8)]
               drop-shadow-[0_0_20px_rgba(80,201,195,0.45)]"
                      />
                    </div>

                    <span className="text-sm font-semibold text-cyan-400">
                      02
                    </span>

                    <h3 className="mt-2 text-xl font-semibold text-white">
                      Precision 3D Scanning
                    </h3>

                    <p className="mt-3 text-sm leading-relaxed text-gray-400 text-justify">
                      Every project starts with the physical part itself. Using high-resolution structured-light and laser scanning, we capture its exact geometry — every curve, edge, and surface detail — with sub-millimeter accuracy.
                    </p>
                  </div>


                  {/* Step 2 */}
                  <div className="group relative overflow-hidden items-center justify-center text-center rounded-2xl border border-white/10 bg-white/[0.05] p-6 backdrop-blur-xl transition-all duration-300 hover:-translate-y-2 hover:border-cyan-400/40 hover:bg-white/[0.08]">

                    <div className="mb-6 flex h-30 w-30 items-center rounded-lg justify-center mx-auto rounded-x bg-cyan-400/10">
                      <img
                        src={PointCloudProcessing}
                        alt="Point Cloud Processing"
                        className="p-4 rounded-2xl relative z-10 w-[100%] h-[100%] object-contain
               drop-shadow-[0_0_8px_rgba(80,201,195,0.8)]
               drop-shadow-[0_0_20px_rgba(80,201,195,0.45)]"
                      />
                    </div>

                    <span className="text-sm font-semibold text-cyan-400">
                      02
                    </span>

                    <h3 className="mt-2 text-xl font-semibold text-white">
                      Point Cloud Processing
                    </h3>

                    <p className="mt-3 text-sm leading-relaxed text-gray-400 text-justify">
                      A 3D scan produces millions of raw data points — noisy, overlapping, and disconnected. We align multiple scan passes, remove outliers and artifacts, and merge everything into one clean, watertight mesh that accurately represents the physical part.
                    </p>
                  </div>


                  {/* Step 3 */}
                  <div className="group relative overflow-hidden items-center justify-center text-center rounded-2xl border border-white/10 bg-white/[0.05] p-6 backdrop-blur-xl transition-all duration-300 hover:-translate-y-2 hover:border-cyan-400/40 hover:bg-white/[0.08]">

                    <div className="mb-6 flex h-30 w-30 items-center rounded-lg justify-center mx-auto rounded-xl bg-cyan-400/10">
                      <img
                        src={ParametricModelling}
                        alt="Parametric Modelling"
                        className="p-4 rounded-2xl relative z-10 w-[100%] h-[100%] object-contain
               drop-shadow-[0_0_8px_rgba(80,201,195,0.8)]
               drop-shadow-[0_0_20px_rgba(80,201,195,0.45)]"
                      />
                    </div>

                    <span className="text-sm font-semibold text-cyan-400">
                      03
                    </span>

                    <h3 className="mt-2 text-xl font-semibold text-white">
                      Parametric Modelling
                    </h3>

                    <p className="mt-3 text-sm leading-relaxed text-gray-400 text-justify">
                      Raw scan data is just points and triangles — it can't be edited like a real part. We rebuild it into native, feature-based CAD models where every fillet, hole, and extrusion is defined by parameters you can change.
                    </p>
                  </div>

                </div>
              </section>

              {/* compatability */}

    <section className='w-full bg-black px-4 py-16 sm:px-6 sm:py-20 lg:px-8 lg:py-24'>
       <h2 className="text-[clamp(2rem,4vw,3.5rem)] text-2xl sm:text-3xl lg:text-4xl font-semibold leading-tight max-w-3xl text-[#4b5563]">
                   Native Files for Your Existing Workflow
                  </h2>
                  <p className="mt-3 text-sm leading-relaxed text-gray-400 text-justify">
                      No format conversion headaches — export straight into the tools you already use.
                    </p>
                    <span className="mb-3 inline-block text-center text-sm font-medium uppercase tracking-[0.2em] text-cyan-400">
                    CAD Software
                  </span>
                  <div className="flex flex-wrap  gap-3 mb-8">
                    <span className="flex items-center gap-2 border border-slate-200 rounded-full px-4 py-2 text-sm text-slate-700 bg-white shadow-sm">
       SolidWorks
      </span>
      <span className="flex items-center gap-2 border border-slate-200 rounded-full px-4 py-2 text-sm text-slate-700 bg-white shadow-sm">
       Autodesk Inventor
      </span>
      <span className="flex items-center gap-2 border border-slate-200 rounded-full px-4 py-2 text-sm text-slate-700 bg-white shadow-sm">
      Solid Edge
      </span>
                  </div>

                  <span className="mb-3 text-center inline-block text-sm font-medium uppercase tracking-[0.2em] text-cyan-400">
                    File Formats
                  </span>
                  <div className="flex flex-wrap  gap-3 mb-8">
                    <span className="flex items-center gap-2 border border-slate-200 rounded-full px-4 py-2 text-sm text-slate-700 bg-white shadow-sm">
       STEP
      </span>
      <span className="flex items-center gap-2 border border-slate-200 rounded-full px-4 py-2 text-sm text-slate-700 bg-white shadow-sm">
       IGES
      </span>
      <span className="flex items-center gap-2 border border-slate-200 rounded-full px-4 py-2 text-sm text-slate-700 bg-white shadow-sm">
     Parasolid
      </span>
                  </div>


    </section>


            </div>

          </main>


          {/* RIGHT */}

          <aside id='contact' className="w-full min-w-0 lg:sticky lg:top-8 lg:self-start">

            <Contactform />

          </aside>

        </div>

      </div>

    </div>
  )
}