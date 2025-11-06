import React from 'react'
import Navbar from '../../navbar'
import EmpoweringFreshers from './empoweringFreshers'
import StrugglingToLand from './strugglingToLand'
import AboutUs from './aboutUs'

import WhyChooseUs from './whyChooseUs'
import Awards from './awards'
import Impacts from './impacts'
import HowItWorks from './howItWorks'
import Testimonials from './testimonials'
import Footer from '../footer'
import MarqueeLogos from './marqueeLogos'


const Home = () => {
  return (
    <div className='bg-white text-black  '>

      <div className='bg-white sticky top-0 z-50'>
        <Navbar />
      </div>
      <EmpoweringFreshers />
      <MarqueeLogos/>
      <StrugglingToLand />
      <AboutUs />

      <WhyChooseUs />
      <Awards />
      <Impacts />
      <HowItWorks />
  
      <Testimonials />
      <Footer />

    </div>
  )
}

export default Home
