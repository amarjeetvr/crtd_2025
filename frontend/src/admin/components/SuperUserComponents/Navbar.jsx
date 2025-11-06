import React from 'react'

function Navbar() {
  return (
    <div className='w-[100%] bg-white '>
        <div className='w-full h-28 shadow-md md:relative md:h-24 lg:h-[98px]'>
        <div className='flex justify-center items-center pt-5 md:absolute md:left-4'>
          <img src="/crtdLogo.png" alt="Logo" className="h-13 " />
          <div >
            <p className="font-bold text-xl text-[#0068B2] lg:text-[22px]">CRTD Technologies</p>
          </div>
        </div>
        <div className='flex justify-center items-center md:pt-8'>
          <p className='font-black	 text-[#0068B2] md:text-[18px] lg:text-xl'>Super Admin</p>
        </div>
      </div>
      </div>
  )
}

export default Navbar