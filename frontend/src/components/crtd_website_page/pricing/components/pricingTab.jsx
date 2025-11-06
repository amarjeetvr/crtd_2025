import React from 'react'

import Navbar from '../../../navbar'
import Hero from './hero'
import PricingPlans from './pricingPlans';
import Choose from './choose';
import Banner from './banner';
import ContactForm from './contactForm';
import Footer from '../../footer';

const PricingTab = () => {
  return (
    <div className='pricing'>
      <Navbar />
      <Hero />
      <div className='bg-white'>
        <PricingPlans />
        <Choose />
        <Banner />
        <ContactForm />
        <Footer />
      </div>

    </div>
  )
}

export default PricingTab
