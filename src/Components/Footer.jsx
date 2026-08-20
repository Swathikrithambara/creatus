import React from 'react'

export default function Footer() {
  return (
    <div>
        <footer className="w-full bg-black border-t border-[#50C9C3]/10">

  <div className="mx-auto max-w-7xl px-5 py-12 sm:px-8 lg:py-16">

    {/* Main footer */}
    <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-4">

      {/* Brand */}
      <div className="lg:col-span-2">
        <h2 className="text-2xl font-bold text-white">
          Creatus<span className="text-[#50C9C3]">.</span>
        </h2>

        <p className="mt-4 max-w-md text-sm leading-6 text-gray-400">
          High-accuracy reverse engineering and production-ready
          CAD solutions for manufacturing, mining and automotive.
        </p>

        <button href='/contact' className="mt-6 rounded-lg border border-[#50C9C3]/40 bg-[#50C9C3]/10 px-5 py-3 text-sm font-medium text-[#50C9C3] transition hover:bg-[#50C9C3] hover:text-black">
          Get a Quote
        </button>
      </div>

      {/* Quick Links */}
      <div>
        <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider text-[#50C9C3]">
          Quick Links
        </h3>

        <ul className="space-y-3 text-sm text-gray-400">
          <li>
            <a href="#" className="transition hover:text-[#50C9C3]">
              Home
            </a>
          </li>

          <li>
            <a href="#" className="transition hover:text-[#50C9C3]">
              Services
            </a>
          </li>

          <li>
            <a href="#" className="transition hover:text-[#50C9C3]">
              Industries
            </a>
          </li>

          <li>
            <a href="#" className="transition hover:text-[#50C9C3]">
              About Us
            </a>
          </li>
        </ul>
      </div>

      {/* Contact */}
      <div>
        <h3 href='/contact' className="mb-4 text-sm font-semibold uppercase tracking-wider text-[#50C9C3]">
          Contact
        </h3>

        <ul className="space-y-3 text-sm text-gray-400">
          <li>
            <a href="tel:0240302314" className="transition hover:text-[#50C9C3]">
              02 4030 2314
            </a>
          </li>

          <li>
            <a
              href="mailto:info@example.com"
              className="transition hover:text-[#50C9C3]"
            >
              info@example.com
            </a>
          </li>

          <li className="leading-6">
            Australia
          </li>
        </ul>
      </div>

    </div>

    {/* Bottom */}
    <div className="mt-12 flex flex-col gap-4 border-t border-white/10 pt-6 text-xs text-gray-500 sm:flex-row sm:items-center sm:justify-between">

      <p>
        © {new Date().getFullYear()} Creatus. All rights reserved.
      </p>

      <div className="flex gap-5">
        <a href="#" className="transition hover:text-[#50C9C3]">
          Privacy Policy
        </a>

        <a href="#" className="transition hover:text-[#50C9C3]">
          Terms
        </a>
      </div>

    </div>

  </div>

</footer>
    </div>
  )
}
