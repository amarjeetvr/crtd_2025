import React, { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

import Navbar from '../../../navbar'
import HeroSection from './heroSection'
import CServices from './cServices'
import Reason from './reason'
import Footer from '../../footer'

const servicesTab = () => {

  const location = useLocation();

  useEffect(() => {
    const hash = location.hash.replace('#', '');
    if (hash === 'services-section') {
      const section = document.getElementById(hash);
      if (section) {
        setTimeout(() => {
          section.scrollIntoView({ behavior: 'smooth' });
        }, 200);
      }
    }
  }, [location]);

  return (
    <div>
      <Navbar />
      <HeroSection />
      <div className='bg-white'>
        <CServices />
        <Reason />
        <Footer />
      </div>

    </div>
  )
}

export default servicesTab
