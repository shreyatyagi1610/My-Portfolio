import React from 'react'
import logo from "../assets/ShreyaTyagiLogo.png"

function Navbar() {
  return (
    <nav className='flex items-center justify-between px-6 py-4 shadow-md'>
      {/* Logo */}
      <div className='flex items-center'>
        <img className='w-40' src={logo} alt='logo' />
      </div>

      {/* Action Buttons */}
      <div className='flex items-center gap-4'>
        {/* Download Resume Button */}
        <a
          href="/KevinRushResume.pdf"
          download
          className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 transition duration-300"
        >
          Download Resume
        </a>

        {/* Hire Me Button (scrolls to #contact section) */}
        <a
          href="#contact"
          className="px-4 py-2 border border-blue-600 text-blue-600 rounded hover:bg-blue-600 hover:text-white transition duration-300"
        >
          Hire Me
        </a>
      </div>
    </nav>
  )
}

export default Navbar
